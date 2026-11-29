--!strict
-- ServerScriptService/Server/Services/StreakService.luau
-- Killstreak progression, Wanted bounty targets, and Arena Boss transformations

local Players = game:GetService("Players")

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local StreakConfig = require(Shared.Config.StreakConfig)
local Remotes = require(Shared.Network.Remotes)

local StreakService = {}

-- Streak and bounty tracking
local PlayerStreaks: { [Player]: number } = {}
local PlayerCoins: { [Player]: number } = {}

function StreakService.Init()
	Players.PlayerAdded:Connect(function(player)
		PlayerStreaks[player] = 0
		PlayerCoins[player] = 0

		player.CharacterAdded:Connect(function(character)
			StreakService.ResetCharacterState(player, character)
		end)
	end)

	Players.PlayerRemoving:Connect(function(player)
		PlayerStreaks[player] = nil
		PlayerCoins[player] = nil
	end)
end

function StreakService.ResetCharacterState(player: Player, character: Model)
	local humanoid = character:WaitForChild("Humanoid", 5) :: Humanoid?
	if humanoid then
		humanoid.MaxHealth = StreakConfig.BaseMaxHealth
		humanoid.Health = StreakConfig.BaseMaxHealth
		humanoid.WalkSpeed = StreakConfig.BaseWalkSpeed
	end

	-- Remove any wanted or boss visual tags
	local head = character:FindFirstChild("Head")
	if head then
		local existing = head:FindFirstChild("WantedBillboard")
		if existing then existing:Destroy() end
		local bossTag = head:FindFirstChild("BossAura")
		if bossTag then bossTag:Destroy() end
	end
end

function StreakService.RegisterKill(killer: Player, victim: Player?)
	if not killer then return end

	local currentStreak = (PlayerStreaks[killer] or 0) + 1
	PlayerStreaks[killer] = currentStreak

	local baseReward = 20
	PlayerCoins[killer] = (PlayerCoins[killer] or 0) + baseReward

	-- Check victim bounty
	local victimBounty = 0
	if victim and PlayerStreaks[victim] then
		local vStreak = PlayerStreaks[victim]
		if vStreak >= 10 then
			victimBounty = StreakConfig.Tiers[10].BountyCoins
		elseif vStreak >= 5 then
			victimBounty = StreakConfig.Tiers[5].BountyCoins
		end

		if victimBounty > 0 then
			PlayerCoins[killer] = (PlayerCoins[killer] or 0) + victimBounty
		end

		-- Reset victim
		PlayerStreaks[victim] = 0
		local StreakUpdatedEvent = Remotes.GetEvent(Remotes.Events.StreakUpdated)
		StreakUpdatedEvent:FireClient(victim, 0, "Normal")
	end

	-- Apply streak buffs to killer
	local character = killer.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	local streakTierName = "Normal"

	if currentStreak >= 10 then
		streakTierName = "Boss"
		if humanoid then
			local bossTier = StreakConfig.Tiers[10]
			humanoid.MaxHealth = StreakConfig.BaseMaxHealth + bossTier.ExtraMaxHealth
			humanoid.Health = humanoid.MaxHealth
			humanoid.WalkSpeed = StreakConfig.BaseWalkSpeed + bossTier.SpeedBonus
			StreakService.AttachBossVisuals(character)
		end
	elseif currentStreak >= 5 then
		streakTierName = "Wanted"
		if humanoid then
			local wantedTier = StreakConfig.Tiers[5]
			humanoid.WalkSpeed = StreakConfig.BaseWalkSpeed + wantedTier.SpeedBonus
			StreakService.AttachWantedBillboard(character)
		end
	elseif currentStreak >= 3 then
		streakTierName = "Rapid"
		if humanoid then
			local rapidTier = StreakConfig.Tiers[3]
			humanoid.WalkSpeed = StreakConfig.BaseWalkSpeed + rapidTier.SpeedBonus
		end
	end

	-- Broadcast streak updates
	local StreakUpdatedEvent = Remotes.GetEvent(Remotes.Events.StreakUpdated)
	StreakUpdatedEvent:FireClient(killer, currentStreak, streakTierName)

	-- Broadcast Kill Feed Announcement
	local PlayerKilledEvent = Remotes.GetEvent(Remotes.Events.PlayerKilled)
	PlayerKilledEvent:FireAllClients({
		Killer = killer.DisplayName,
		Victim = victim and victim.DisplayName or "Enemy",
		Streak = currentStreak,
		Tier = streakTierName,
		BountyCollected = victimBounty,
	})
end

function StreakService.AttachWantedBillboard(character: Model?)
	if not character then return end
	local head = character:FindFirstChild("Head") :: BasePart?
	if not head or head:FindFirstChild("WantedBillboard") then return end

	local billboard = Instance.new("BillboardGui")
	billboard.Name = "WantedBillboard"
	billboard.Size = UDim2.new(0, 140, 0, 45)
	billboard.StudsOffset = Vector3.new(0, 3.5, 0)
	billboard.AlwaysOnTop = true
	billboard.MaxDistance = 500

	local textLabel = Instance.new("TextLabel")
	textLabel.Size = UDim2.new(1, 0, 1, 0)
	textLabel.BackgroundColor3 = Color3.fromRGB(200, 0, 40)
	textLabel.BackgroundTransparency = 0.25
	textLabel.BorderSizePixel = 0
	textLabel.Font = Enum.Font.GothamBlack
	textLabel.Text = "★ WANTED (2x BOUNTY)"
	textLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
	textLabel.TextScaled = true
	textLabel.Parent = billboard

	local uiCorner = Instance.new("UICorner")
	uiCorner.CornerRadius = UDim.new(0, 8)
	uiCorner.Parent = textLabel

	billboard.Parent = head
end

function StreakService.AttachBossVisuals(character: Model?)
	if not character then return end
	local head = character:FindFirstChild("Head") :: BasePart?
	if not head then return end

	-- Remove wanted billboard if upgrading to boss
	local oldWanted = head:FindFirstChild("WantedBillboard")
	if oldWanted then oldWanted:Destroy() end

	if head:FindFirstChild("BossAura") then return end

	local billboard = Instance.new("BillboardGui")
	billboard.Name = "BossAura"
	billboard.Size = UDim2.new(0, 180, 0, 50)
	billboard.StudsOffset = Vector3.new(0, 4, 0)
	billboard.AlwaysOnTop = true

	local textLabel = Instance.new("TextLabel")
	textLabel.Size = UDim2.new(1, 0, 1, 0)
	textLabel.BackgroundColor3 = Color3.fromRGB(255, 190, 0)
	textLabel.BackgroundTransparency = 0.15
	textLabel.BorderSizePixel = 0
	textLabel.Font = Enum.Font.GothamBlack
	textLabel.Text = "👑 ARENA BOSS 👑"
	textLabel.TextColor3 = Color3.fromRGB(15, 15, 15)
	textLabel.TextScaled = true
	textLabel.Parent = billboard

	local uiCorner = Instance.new("UICorner")
	uiCorner.CornerRadius = UDim.new(0, 8)
	uiCorner.Parent = textLabel

	billboard.Parent = head

	-- Highlight body with gold outline
	local highlight = Instance.new("Highlight")
	highlight.Name = "BossHighlight"
	highlight.FillColor = Color3.fromRGB(255, 215, 0)
	highlight.FillTransparency = 0.7
	highlight.OutlineColor = Color3.fromRGB(255, 240, 100)
	highlight.Parent = character
end

return StreakService
