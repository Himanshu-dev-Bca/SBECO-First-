--!strict
-- StarterPlayerScripts/Client/Controllers/CombatController.client.luau
-- Handles player input (Attack, Dash, Parry), camera effects, tracers, and hitmarkers

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local localPlayer = Players.LocalPlayer
local mouse = localPlayer:GetMouse()
local camera = Workspace.CurrentCamera

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local WeaponsConfig = require(Shared.Config.WeaponsConfig)
local Remotes = require(Shared.Network.Remotes)

local currentWeapon: WeaponsConfig.WeaponType = "Katana"
local lastAttackTime = 0
local lastDashTime = 0
local lastParryTime = 0
local isSwinging = false

-- Procedural Combat Arm Pose (R15 & R6)
RunService.Stepped:Connect(function()
	local character = localPlayer.Character
	if not character then return end
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not humanoid or humanoid.Health <= 0 then return end

	-- R15 Rig
	local rightUpperArm = character:FindFirstChild("RightUpperArm")
	local r15Shoulder = rightUpperArm and rightUpperArm:FindFirstChild("RightShoulder") :: Motor6D?
	if r15Shoulder then
		if isSwinging then
			r15Shoulder.Transform = CFrame.Angles(math.rad(25), math.rad(-35), math.rad(55))
		else
			r15Shoulder.Transform = CFrame.Angles(math.rad(70), math.rad(15), math.rad(-10))
		end
		return
	end

	-- R6 Rig
	local torso = character:FindFirstChild("Torso")
	local r6Shoulder = torso and torso:FindFirstChild("Right Shoulder") :: Motor6D?
	if r6Shoulder then
		if isSwinging then
			r6Shoulder.Transform = CFrame.Angles(math.rad(30), math.rad(-25), math.rad(45))
		else
			r6Shoulder.Transform = CFrame.Angles(math.rad(80), math.rad(15), 0)
		end
	end
end)

-- Listen for Weapon Rotations
local WeaponRotatedEvent = Remotes.GetEvent(Remotes.Events.WeaponRotated)
WeaponRotatedEvent.OnClientEvent:Connect(function(newWeapon: WeaponsConfig.WeaponType)
	currentWeapon = newWeapon
end)

-- Request Attack Logic
local function TryAttack()
	local character = localPlayer.Character
	if not character then return end
	local root = character:FindFirstChild("HumanoidRootPart") :: BasePart?
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not root or not humanoid or humanoid.Health <= 0 then return end

	local stats = WeaponsConfig.Stats[currentWeapon]
	if not stats then return end

	local now = os.clock()
	if (now - lastAttackTime) < stats.FireRate then
		return
	end
	lastAttackTime = now

	isSwinging = true
	task.delay(0.18, function()
		isSwinging = false
	end)

	local RequestAttackEvent = Remotes.GetEvent(Remotes.Events.RequestAttack)

	if currentWeapon == "Katana" or currentWeapon == "GrapplingBlade" then
		-- Melee sphere sweep in front of player
		local forwardVector = root.CFrame.LookVector
		local checkOrigin = root.Position + forwardVector * 4

		local overlapParams = OverlapParams.new()
		overlapParams.FilterDescendantsInstances = { character }
		overlapParams.FilterType = RaycastFilterType.Exclude

		local hitParts = Workspace:GetPartBoundsInRadius(checkOrigin, stats.MaxRange, overlapParams)
		local targetModel: Model? = nil

		for _, part in ipairs(hitParts) do
			local model = part:FindFirstAncestorOfClass("Model")
			if model and model:FindFirstChildOfClass("Humanoid") and model ~= character then
				targetModel = model
				break
			end
		end

		RequestAttackEvent:FireServer({
			TargetModel = targetModel,
		})
	else
		-- Firearms: Raycast towards mouse 3D position
		local raycastParams = RaycastParams.new()
		raycastParams.FilterDescendantsInstances = { character }
		raycastParams.FilterType = RaycastFilterType.Exclude

		local targetPos = mouse.Hit.Position
		local origin = root.Position + Vector3.new(0, 1.5, 0)
		local dir = (targetPos - origin).Unit * stats.MaxRange

		local rayResult = Workspace:Raycast(origin, dir, raycastParams)
		local hitPart = rayResult and rayResult.Instance or nil

		RequestAttackEvent:FireServer({
			HitPart = hitPart,
			HitPosition = rayResult and rayResult.Position or (origin + dir),
		})
	end
end

-- Dash-Slash (Left Shift or Q)
local function TryDash()
	local character = localPlayer.Character
	if not character then return end
	local root = character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not root then return end

	local stats = WeaponsConfig.Stats[currentWeapon]
	if not stats or not stats.DashCooldown then return end

	local now = os.clock()
	if (now - lastDashTime) < stats.DashCooldown then return end
	lastDashTime = now

	-- Dash impulse forward
	local moveDir = character:FindFirstChildOfClass("Humanoid") and character:FindFirstChildOfClass("Humanoid").MoveDirection
	if not moveDir or moveDir.Magnitude == 0 then
		moveDir = root.CFrame.LookVector
	end

	local bodyVelocity = Instance.new("BodyVelocity")
	bodyVelocity.MaxForce = Vector3.new(100000, 10000, 100000)
	bodyVelocity.Velocity = moveDir.Unit * 85
	bodyVelocity.Parent = root
	task.delay(0.2, function()
		bodyVelocity:Destroy()
	end)

	-- FOV pulse
	local originalFOV = camera.FieldOfView
	camera.FieldOfView = originalFOV + 12
	TweenService:Create(camera, TweenInfo.new(0.35, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
		FieldOfView = originalFOV
	}):Play()
end

-- Parry (Right Click or F key)
local function TryParry()
	local stats = WeaponsConfig.Stats[currentWeapon]
	if not stats or not stats.ParryWindow then return end

	local now = os.clock()
	if (now - lastParryTime) < (stats.ParryCooldown or 2.0) then return end
	lastParryTime = now

	local RequestParryEvent = Remotes.GetEvent(Remotes.Events.RequestParry)
	RequestParryEvent:FireServer()
end

-- Input Bindings
UserInputService.InputBegan:Connect(function(input, gameProcessed)
	if gameProcessed then return end

	if input.UserInputType == Enum.UserInputType.MouseButton1 then
		TryAttack()
	elseif input.UserInputType == Enum.UserInputType.MouseButton2 or input.KeyCode == Enum.KeyCode.F then
		TryParry()
	elseif input.KeyCode == Enum.KeyCode.LeftShift or input.KeyCode == Enum.KeyCode.Q then
		TryDash()
	end
end)

-- Camera Shake Helper
local function ScreenShake(intensity: number, duration: number)
	local startTime = os.clock()
	local connection
	connection = RunService.RenderStepped:Connect(function()
		local elapsed = os.clock() - startTime
		if elapsed >= duration then
			connection:Disconnect()
			return
		end
		local damping = 1 - (elapsed / duration)
		local shakeOffset = Vector3.new(
			(math.random() - 0.5) * intensity * damping,
			(math.random() - 0.5) * intensity * damping,
			0
		)
		camera.CFrame = camera.CFrame * CFrame.new(shakeOffset)
	end)
end

-- Hit feedback: Headshot slow-mo camera snap & floating damage text
local DamageDealtEvent = Remotes.GetEvent(Remotes.Events.DamageDealt)
DamageDealtEvent.OnClientEvent:Connect(function(damage: number, isHeadshotOrCounter: boolean)
	ScreenShake(0.3, 0.15)
	if isHeadshotOrCounter then
		-- Viral clip micro slow-mo flash
		local originalFOV = camera.FieldOfView
		camera.FieldOfView = originalFOV - 8
		TweenService:Create(camera, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), {
			FieldOfView = originalFOV
		}):Play()
	end
end)

-- Parry visual deflection sparks
local ParrySuccessEvent = Remotes.GetEvent(Remotes.Events.ParrySuccess)
ParrySuccessEvent.OnClientEvent:Connect(function(defendingPlayer: Player, actionType: string, sparkPos: Vector3?)
	if (actionType == "ParryDeflect" or actionType == "PerfectParryDeflect") and sparkPos then
		local isPerfect = actionType == "PerfectParryDeflect"
		local sparkPart = Instance.new("Part")
		sparkPart.Size = if isPerfect then Vector3.new(3, 3, 3) else Vector3.new(1.5, 1.5, 1.5)
		sparkPart.Position = sparkPos
		sparkPart.Anchored = true
		sparkPart.CanCollide = false
		sparkPart.Material = Enum.Material.Neon
		sparkPart.Color = if isPerfect then Color3.fromRGB(255, 215, 0) else Color3.fromRGB(0, 255, 255)
		sparkPart.Parent = Workspace

		ScreenShake(if isPerfect then 0.6 else 0.25, 0.2)

		TweenService:Create(sparkPart, TweenInfo.new(if isPerfect then 0.45 else 0.3), {
			Size = Vector3.new(0, 0, 0),
			Transparency = 1,
		}):Play()
		task.delay(0.5, function()
			sparkPart:Destroy()
		end)
	end
end)

-- Counterattack Golden Buff Listener
local CounterattackEvent = Remotes.GetEvent(Remotes.Events.CounterattackState)
CounterattackEvent.OnClientEvent:Connect(function(isActive: boolean)
	if isActive then
		-- Flash golden aura on player's screen
		local originalFOV = camera.FieldOfView
		camera.FieldOfView = originalFOV + 4
		TweenService:Create(camera, TweenInfo.new(0.25, Enum.EasingStyle.Sine), {
			FieldOfView = originalFOV
		}):Play()
	end
end)

-- Knockback impulse listener
local KnockbackAppliedEvent = Remotes.GetEvent(Remotes.Events.KnockbackApplied)
KnockbackAppliedEvent.OnClientEvent:Connect(function(knockbackVector: Vector3)
	local character = localPlayer.Character
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if root then
		root.AssemblyLinearVelocity = knockbackVector
		ScreenShake(0.5, 0.25)
	end
end)

-- Replicated Weapon FX (Neon Slashes and Bullet Tracers)
local AttackReplicatedEvent = Remotes.GetEvent(Remotes.Events.AttackReplicated)
AttackReplicatedEvent.OnClientEvent:Connect(function(attackingPlayer: Player, weaponType: string, attackData: any)
	local char = attackingPlayer.Character
	local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not root then return end

	if weaponType == "Katana" or weaponType == "GrapplingBlade" then
		-- Render Neon Slash Wave
		local slashArc = Instance.new("Part")
		slashArc.Size = Vector3.new(4, 0.2, 5)
		slashArc.CFrame = root.CFrame * CFrame.new(0, 0, -3) * CFrame.Angles(0, 0, math.rad(math.random(-25, 25)))
		slashArc.Material = Enum.Material.Neon
		slashArc.Color = if weaponType == "Katana" then Color3.fromRGB(0, 255, 204) else Color3.fromRGB(170, 0, 255)
		slashArc.CanCollide = false
		slashArc.Anchored = true
		slashArc.Parent = Workspace

		TweenService:Create(slashArc, TweenInfo.new(0.2, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
			Size = Vector3.new(6, 0.05, 7),
			Transparency = 1,
		}):Play()
		task.delay(0.22, function()
			slashArc:Destroy()
		end)
	else
		-- Render High-Speed Bullet Tracer
		local origin = root.Position + Vector3.new(0, 1.5, 0)
		local endPos = attackData.HitPosition or (origin + root.CFrame.LookVector * 100)
		local distance = (endPos - origin).Magnitude

		local tracer = Instance.new("Part")
		tracer.Size = Vector3.new(0.2, 0.2, distance)
		tracer.CFrame = CFrame.new(origin:Lerp(endPos, 0.5), endPos)
		tracer.Material = Enum.Material.Neon
		tracer.Color = if weaponType == "Shotgun" then Color3.fromRGB(255, 170, 0) else Color3.fromRGB(255, 0, 128)
		tracer.CanCollide = false
		tracer.Anchored = true
		tracer.Parent = Workspace

		TweenService:Create(tracer, TweenInfo.new(0.12), {
			Transparency = 1,
			Size = Vector3.new(0.05, 0.05, distance),
		}):Play()
		task.delay(0.15, function()
			tracer:Destroy()
		end)
	end
end)
