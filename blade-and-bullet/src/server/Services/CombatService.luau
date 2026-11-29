--!strict
-- ServerScriptService/Server/Services/CombatService.luau
-- Authoritative combat engine, anti-exploit verification, hit detection, and parry logic

local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local WeaponsConfig = require(Shared.Config.WeaponsConfig)
local Remotes = require(Shared.Network.Remotes)
local WeaponModelService = require(script.Parent:WaitForChild("WeaponModelService"))

local CombatService = {}

-- State tracking per player
local LastAttackTime: { [Player]: number } = {}
local ParryState: { [Player]: { ActiveUntil: number, StartTime: number } } = {}
local CurrentEquippedWeapon: { [Player]: WeaponsConfig.WeaponType } = {}
local ComboStep: { [Player]: number } = {}
local LastComboTime: { [Player]: number } = {}
local CounterattackBuff: { [Player]: number } = {}

-- Dependency reference injected on startup
local StreakService = nil

function CombatService.Init(streakServiceRef: any)
	StreakService = streakServiceRef

	local RequestAttackEvent = Remotes.GetEvent(Remotes.Events.RequestAttack)
	local RequestParryEvent = Remotes.GetEvent(Remotes.Events.RequestParry)

	RequestAttackEvent.OnServerEvent:Connect(function(player: Player, attackData: any)
		CombatService.ProcessAttack(player, attackData)
	end)

	RequestParryEvent.OnServerEvent:Connect(function(player: Player)
		CombatService.ProcessParry(player)
	end)

	local function SetupPlayerCharacter(player: Player, character: Model)
		character:WaitForChild("HumanoidRootPart", 10)
		task.wait(0.15)
		local weaponType = CombatService.GetPlayerWeapon(player)
		WeaponModelService.EquipVisualWeapon(player, weaponType)
	end

	Players.PlayerAdded:Connect(function(player)
		if player.Character then
			SetupPlayerCharacter(player, player.Character)
		end
		player.CharacterAdded:Connect(function(character)
			SetupPlayerCharacter(player, character)
		end)
	end)

	for _, player in ipairs(Players:GetPlayers()) do
		if player.Character then
			SetupPlayerCharacter(player, player.Character)
		end
		player.CharacterAdded:Connect(function(character)
			SetupPlayerCharacter(player, character)
		end)
	end

	Players.PlayerRemoving:Connect(function(player)
		LastAttackTime[player] = nil
		ParryState[player] = nil
		CurrentEquippedWeapon[player] = nil
		ComboStep[player] = nil
		LastComboTime[player] = nil
		CounterattackBuff[player] = nil
	end)
end

function CombatService.SetPlayerWeapon(player: Player, weaponType: WeaponsConfig.WeaponType)
	CurrentEquippedWeapon[player] = weaponType
	WeaponModelService.EquipVisualWeapon(player, weaponType)
end

function CombatService.GetPlayerWeapon(player: Player): WeaponsConfig.WeaponType
	return CurrentEquippedWeapon[player] or "Katana"
end

function CombatService.ProcessParry(player: Player)
	local character = player.Character
	if not character then return end
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not humanoid or humanoid.Health <= 0 then return end

	local weaponType = CombatService.GetPlayerWeapon(player)
	local stats = WeaponsConfig.Stats[weaponType]
	if not stats or not stats.ParryWindow then
		-- Only weapons with parry ability (e.g. Katana) can parry
		return
	end

	local now = os.clock()
	local existing = ParryState[player]
	if existing and (now - existing.StartTime) < (stats.ParryCooldown or 2.0) then
		-- Cooldown still active
		return
	end

	ParryState[player] = {
		StartTime = now,
		ActiveUntil = now + stats.ParryWindow,
	}

	-- Replicate visual stance / neon aura to other clients
	local ParrySuccessEvent = Remotes.GetEvent(Remotes.Events.ParrySuccess)
	ParrySuccessEvent:FireAllClients(player, "ParryStance")
end

function CombatService.ProcessAttack(player: Player, attackData: any)
	local character = player.Character
	if not character then return end
	local rootPart = character:FindFirstChild("HumanoidRootPart") :: BasePart?
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not rootPart or not humanoid or humanoid.Health <= 0 then return end

	local weaponType = CombatService.GetPlayerWeapon(player)
	local stats = WeaponsConfig.Stats[weaponType]
	if not stats then return end

	-- 1. Anti-Exploit: Server-side Fire Rate Check
	local now = os.clock()
	local lastTime = LastAttackTime[player] or 0
	local minInterval = stats.FireRate * 0.85 -- 15% latency tolerance buffer
	if (now - lastTime) < minInterval then
		-- Suspicious fire rate / packet spam, reject
		return
	end
	LastAttackTime[player] = now

	-- Replicate attack animation & visual tracers to everyone else
	local AttackReplicatedEvent = Remotes.GetEvent(Remotes.Events.AttackReplicated)
	AttackReplicatedEvent:FireAllClients(player, weaponType, attackData)

	-- If melee attack
	if weaponType == "Katana" or weaponType == "GrapplingBlade" then
		CombatService.ProcessMeleeHit(player, stats, attackData)
	else
		-- Firearms (Pistol, Shotgun)
		CombatService.ProcessRangedHit(player, stats, attackData)
	end
end

function CombatService.ProcessMeleeHit(attacker: Player, stats: WeaponsConfig.WeaponStats, attackData: any)
	local attackerChar = attacker.Character
	if not attackerChar then return end
	local attackerRoot = attackerChar:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not attackerRoot then return end

	local targetModel = attackData.TargetModel :: Model?
	if not targetModel or not targetModel:IsA("Model") then return end

	local targetPlayer = Players:GetPlayerFromCharacter(targetModel)
	local targetHumanoid = targetModel:FindFirstChildOfClass("Humanoid")
	local targetRoot = targetModel:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not targetHumanoid or not targetRoot or targetHumanoid.Health <= 0 then return end

	-- 2. Anti-Exploit: Server-side distance check
	local distance = (attackerRoot.Position - targetRoot.Position).Magnitude
	if distance > (stats.MaxRange + 8) then
		-- Too far for melee, possible reach exploiter
		return
	end

	-- 3. Check for Active Parry on Target
	local now = os.clock()
	local targetParry = targetPlayer and ParryState[targetPlayer]
	if targetParry and now <= targetParry.ActiveUntil then
		local parryElapsed = now - targetParry.StartTime
		local isPerfect = parryElapsed <= (stats.PerfectParryWindow or 0.12)

		-- PARRY SUCCESS! Target deflected the blade
		local ParrySuccessEvent = Remotes.GetEvent(Remotes.Events.ParrySuccess)
		local action = if isPerfect then "PerfectParryDeflect" else "ParryDeflect"
		ParrySuccessEvent:FireAllClients(targetPlayer, action, attackerRoot.Position)

		if isPerfect and targetPlayer then
			-- Grant 1.0s counterattack critical window to defender (+50% dmg)
			CounterattackBuff[targetPlayer] = now + 1.0
			local CounterattackEvent = Remotes.GetEvent(Remotes.Events.CounterattackState)
			CounterattackEvent:FireClient(targetPlayer, true)
		end

		-- Stun / slow attacker for misplay (longer for perfect parry)
		local stunDuration = if isPerfect then 1.25 else 0.8
		local attackerHumanoid = attackerChar:FindFirstChildOfClass("Humanoid")
		if attackerHumanoid then
			local originalSpeed = attackerHumanoid.WalkSpeed
			attackerHumanoid.WalkSpeed = 4
			task.delay(stunDuration, function()
				if attackerHumanoid and attackerHumanoid.Parent then
					attackerHumanoid.WalkSpeed = originalSpeed
				end
			end)
		end
		return
	end

	-- 4. Calculate Combo Step & Damage Multipliers
	local lastCombo = LastComboTime[attacker] or 0
	local step = ComboStep[attacker] or 1
	if (now - lastCombo) > (stats.ComboResetTime or 1.1) then
		step = 1
	end

	local damageMultiplier = 1.0
	local isFinisher = false
	if step == 1 then
		damageMultiplier = 1.0
		ComboStep[attacker] = 2
	elseif step == 2 then
		damageMultiplier = 1.12
		ComboStep[attacker] = 3
	elseif step >= 3 then
		damageMultiplier = 1.5
		isFinisher = true
		ComboStep[attacker] = 1
	end
	LastComboTime[attacker] = now

	-- Check for active counterattack buff on attacker
	local counterExpiry = CounterattackBuff[attacker] or 0
	local isCounter = false
	if now <= counterExpiry then
		damageMultiplier = damageMultiplier * 1.5
		isCounter = true
		CounterattackBuff[attacker] = 0
		local CounterattackEvent = Remotes.GetEvent(Remotes.Events.CounterattackState)
		CounterattackEvent:FireClient(attacker, false)
	end

	local calculatedDamage = math.round(stats.BaseDamage * damageMultiplier)

	-- 5. Apply Directional Knockback on Finisher
	if isFinisher and targetRoot then
		local impulseDir = (targetRoot.Position - attackerRoot.Position)
		local horizontalDir = Vector3.new(impulseDir.X, 0, impulseDir.Z).Unit
		local knockbackVector = (horizontalDir * 55) + Vector3.new(0, 18, 0)

		local KnockbackEvent = Remotes.GetEvent(Remotes.Events.KnockbackApplied)
		if targetPlayer then
			KnockbackEvent:FireClient(targetPlayer, knockbackVector)
		end
		targetRoot:ApplyImpulse(knockbackVector * targetRoot.AssemblyMass)
	end

	-- Apply damage
	CombatService.ApplyDamage(attacker, targetHumanoid, calculatedDamage, isCounter)
end

function CombatService.ProcessRangedHit(attacker: Player, stats: WeaponsConfig.WeaponStats, attackData: any)
	local attackerChar = attacker.Character
	if not attackerChar then return end
	local attackerRoot = attackerChar:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not attackerRoot then return end

	local targetHitPart = attackData.HitPart :: BasePart?
	if not targetHitPart or not targetHitPart.Parent then return end

	local targetModel = targetHitPart.Parent :: Model
	local targetHumanoid = targetModel:FindFirstChildOfClass("Humanoid")
	if not targetHumanoid or targetHumanoid.Health <= 0 then return end

	-- Distance validation
	local distance = (attackerRoot.Position - targetHitPart.Position).Magnitude
	if distance > (stats.MaxRange + 15) then
		return
	end

	-- Line of sight verification via Raycast
	local raycastParams = RaycastParams.new()
	raycastParams.FilterDescendantsInstances = { attackerChar, targetModel }
	raycastParams.FilterType = RaycastFilterType.Exclude

	local direction = (targetHitPart.Position - attackerRoot.Position)
	local rayResult = Workspace:Raycast(attackerRoot.Position, direction.Unit * (distance - 1), raycastParams)
	if rayResult and rayResult.Instance and not rayResult.Instance.CanCollide then
		-- Hit through a solid wall, reject
		return
	end

	-- Headshot verification
	local isHeadshot = targetHitPart.Name == "Head"
	local finalDamage = stats.BaseDamage
	if isHeadshot then
		finalDamage = math.round(finalDamage * stats.HeadshotMultiplier)
	end

	CombatService.ApplyDamage(attacker, targetHumanoid, finalDamage, isHeadshot)
end

function CombatService.ApplyDamage(attacker: Player, targetHumanoid: Humanoid, amount: number, isHeadshot: boolean)
	if targetHumanoid.Health <= 0 then return end

	targetHumanoid:TakeDamage(amount)

	-- Send hit confirmation to attacker (triggers headshot flash and floating combat numbers)
	local DamageDealtEvent = Remotes.GetEvent(Remotes.Events.DamageDealt)
	DamageDealtEvent:FireClient(attacker, amount, isHeadshot)

	-- Check for elimination
	if targetHumanoid.Health <= 0 then
		local victimPlayer = Players:GetPlayerFromCharacter(targetHumanoid.Parent)
		if StreakService then
			StreakService.RegisterKill(attacker, victimPlayer)
		end
	end
end

return CombatService
