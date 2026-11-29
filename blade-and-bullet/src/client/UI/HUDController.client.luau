--!strict
-- StarterPlayerScripts/Client/UI/HUDController.client.luau
-- Cyberpunk Neon UI: Weapon Rotation Timer, Killstreaks, and Clip-Worthy Announcer

local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local localPlayer = Players.LocalPlayer
local playerGui = localPlayer:WaitForChild("PlayerGui") :: PlayerGui

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local WeaponsConfig = require(Shared.Config.WeaponsConfig)
local StreakConfig = require(Shared.Config.StreakConfig)
local Remotes = require(Shared.Network.Remotes)

-- Construct HUD ScreenGui
local screenGui = Instance.new("ScreenGui")
screenGui.Name = "BladeAndBulletHUD"
screenGui.ResetOnSpawn = false
screenGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
screenGui.Parent = playerGui

-- ==================== 1. TOP ROTATION BAR ====================
local topContainer = Instance.new("Frame")
topContainer.Name = "TopContainer"
topContainer.Size = UDim2.new(0, 360, 0, 75)
topContainer.Position = UDim2.new(0.5, -180, 0, 15)
topContainer.BackgroundColor3 = Color3.fromRGB(15, 15, 24)
topContainer.BackgroundTransparency = 0.2
topContainer.BorderSizePixel = 0
topContainer.Parent = screenGui

local topCorner = Instance.new("UICorner")
topCorner.CornerRadius = UDim.new(0, 10)
topCorner.Parent = topContainer

local topStroke = Instance.new("UIStroke")
topStroke.Color = Color3.fromRGB(0, 240, 255)
topStroke.Thickness = 2
topStroke.Parent = topContainer

local weaponTitleLabel = Instance.new("TextLabel")
weaponTitleLabel.Name = "WeaponTitle"
weaponTitleLabel.Size = UDim2.new(1, 0, 0, 26)
weaponTitleLabel.Position = UDim2.new(0, 0, 0, 6)
weaponTitleLabel.BackgroundTransparency = 1
weaponTitleLabel.Font = Enum.Font.GothamBlack
weaponTitleLabel.Text = "CURRENT: NEON EDGE (KATANA)"
weaponTitleLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
weaponTitleLabel.TextSize = 14
weaponTitleLabel.Parent = topContainer

local timerLabel = Instance.new("TextLabel")
timerLabel.Name = "TimerLabel"
timerLabel.Size = UDim2.new(1, 0, 0, 20)
timerLabel.Position = UDim2.new(0, 0, 0, 30)
timerLabel.BackgroundTransparency = 1
timerLabel.Font = Enum.Font.GothamBold
timerLabel.Text = "WEAPON ROTATION IN 60s"
timerLabel.TextColor3 = Color3.fromRGB(0, 240, 255)
timerLabel.TextSize = 12
timerLabel.Parent = topContainer

local progressBarBg = Instance.new("Frame")
progressBarBg.Name = "ProgressBarBg"
progressBarBg.Size = UDim2.new(0.9, 0, 0, 6)
progressBarBg.Position = UDim2.new(0.05, 0, 0, 56)
progressBarBg.BackgroundColor3 = Color3.fromRGB(30, 30, 45)
progressBarBg.BorderSizePixel = 0
progressBarBg.Parent = topContainer

local progressBarFill = Instance.new("Frame")
progressBarFill.Name = "ProgressBarFill"
progressBarFill.Size = UDim2.new(1, 0, 1, 0)
progressBarFill.BackgroundColor3 = Color3.fromRGB(0, 240, 255)
progressBarFill.BorderSizePixel = 0
progressBarFill.Parent = progressBarBg

-- ==================== 2. KILL STREAK BADGE ====================
local streakContainer = Instance.new("Frame")
streakContainer.Name = "StreakContainer"
streakContainer.Size = UDim2.new(0, 180, 0, 50)
streakContainer.Position = UDim2.new(0, 25, 1, -75)
streakContainer.BackgroundColor3 = Color3.fromRGB(15, 15, 24)
streakContainer.BackgroundTransparency = 0.25
streakContainer.BorderSizePixel = 0
streakContainer.Parent = screenGui

local streakCorner = Instance.new("UICorner")
streakCorner.CornerRadius = UDim.new(0, 8)
streakCorner.Parent = streakContainer

local streakLabel = Instance.new("TextLabel")
streakLabel.Name = "StreakLabel"
streakLabel.Size = UDim2.new(1, 0, 1, 0)
streakLabel.BackgroundTransparency = 1
streakLabel.Font = Enum.Font.GothamBlack
streakLabel.Text = "STREAK: 0"
streakLabel.TextColor3 = Color3.fromRGB(200, 200, 220)
streakLabel.TextSize = 16
streakLabel.Parent = streakContainer

-- ==================== 3. ANNOUNCER POPUP ====================
local announcerLabel = Instance.new("TextLabel")
announcerLabel.Name = "AnnouncerLabel"
announcerLabel.Size = UDim2.new(0, 600, 0, 60)
announcerLabel.Position = UDim2.new(0.5, -300, 0, 105)
announcerLabel.BackgroundTransparency = 1
announcerLabel.Font = Enum.Font.GothamBlack
announcerLabel.Text = ""
announcerLabel.TextColor3 = Color3.fromRGB(255, 220, 0)
announcerLabel.TextScaled = true
announcerLabel.TextTransparency = 1
announcerLabel.Parent = screenGui

local function TriggerAnnouncement(text: string, color: Color3)
	announcerLabel.Text = text
	announcerLabel.TextColor3 = color
	announcerLabel.TextTransparency = 0
	announcerLabel.Size = UDim2.new(0, 650, 0, 70)
	announcerLabel.Position = UDim2.new(0.5, -325, 0, 100)

	TweenService:Create(announcerLabel, TweenInfo.new(0.4, Enum.EasingStyle.Back, Enum.EasingDirection.Out), {
		Size = UDim2.new(0, 600, 0, 60),
		Position = UDim2.new(0.5, -300, 0, 105),
	}):Play()

	task.delay(2.2, function()
		TweenService:Create(announcerLabel, TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.In), {
			TextTransparency = 1
		}):Play()
	end)
end

-- Remote Listeners
local RotationTimerEvent = Remotes.GetEvent(Remotes.Events.RotationTimer)
RotationTimerEvent.OnClientEvent:Connect(function(secondsRemaining: number, currentWeaponType: WeaponsConfig.WeaponType)
	local stats = WeaponsConfig.Stats[currentWeaponType]
	local weaponName = stats and stats.Name:upper() or currentWeaponType:upper()
	weaponTitleLabel.Text = `CURRENT: {weaponName} ({stats and stats.Category:upper() or "WEAPON"})`
	timerLabel.Text = `WEAPON ROTATION IN {secondsRemaining}s`

	local pct = math.clamp(secondsRemaining / WeaponsConfig.RotationIntervalSeconds, 0, 1)
	progressBarFill.Size = UDim2.new(pct, 0, 1, 0)

	if secondsRemaining <= 5 and secondsRemaining > 0 then
		timerLabel.TextColor3 = Color3.fromRGB(255, 50, 80)
		topStroke.Color = Color3.fromRGB(255, 50, 80)
	else
		timerLabel.TextColor3 = Color3.fromRGB(0, 240, 255)
		topStroke.Color = Color3.fromRGB(0, 240, 255)
	end
end)

local WeaponRotatedEvent = Remotes.GetEvent(Remotes.Events.WeaponRotated)
WeaponRotatedEvent.OnClientEvent:Connect(function(newWeapon: WeaponsConfig.WeaponType)
	local stats = WeaponsConfig.Stats[newWeapon]
	local name = stats and stats.Name or newWeapon
	TriggerAnnouncement(`ROTATION: {name:upper()} EQUIPPED!`, Color3.fromRGB(0, 255, 200))
end)

local StreakUpdatedEvent = Remotes.GetEvent(Remotes.Events.StreakUpdated)
StreakUpdatedEvent.OnClientEvent:Connect(function(streak: number, tier: string)
	if streak == 0 then
		streakLabel.Text = "STREAK: 0"
		streakLabel.TextColor3 = Color3.fromRGB(200, 200, 220)
	else
		streakLabel.Text = `🔥 STREAK: {streak} [{tier:upper()}]`
		if tier == "Boss" then
			streakLabel.TextColor3 = Color3.fromRGB(255, 215, 0)
		elseif tier == "Wanted" then
			streakLabel.TextColor3 = Color3.fromRGB(255, 30, 70)
		else
			streakLabel.TextColor3 = Color3.fromRGB(0, 240, 255)
		end
	end
end)

local PlayerKilledEvent = Remotes.GetEvent(Remotes.Events.PlayerKilled)
PlayerKilledEvent.OnClientEvent:Connect(function(data: any)
	if data.Tier == "Boss" then
		TriggerAnnouncement(`👑 {data.Killer} BECAME THE ARENA BOSS!`, Color3.fromRGB(255, 215, 0))
	elseif data.Tier == "Wanted" then
		TriggerAnnouncement(`⚠️ {data.Killer} IS NOW WANTED!`, Color3.fromRGB(255, 50, 70))
	elseif data.BountyCollected and data.BountyCollected > 0 then
		TriggerAnnouncement(`💰 {data.Killer} ELIMINATED WANTED TARGET (+{data.BountyCollected} COINS)!`, Color3.fromRGB(50, 255, 100))
	end
end)

-- Counterattack & Perfect Parry Announcer Feedback
local CounterattackEvent = Remotes.GetEvent(Remotes.Events.CounterattackState)
CounterattackEvent.OnClientEvent:Connect(function(isActive: boolean)
	if isActive then
		TriggerAnnouncement("⚡ PERFECT PARRY! COUNTERATTACK READY (+50% DMG) ⚡", Color3.fromRGB(255, 220, 0))
	end
end)
