--!strict
-- ServerScriptService/Server/Services/WeaponModelService.luau
-- Procedural 3D Weapon Models with Cyberpunk Neon lighting, glowing blades & dynamic trails

local Players = game:GetService("Players")

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local WeaponsConfig = require(Shared.Config.WeaponsConfig)

local WeaponModelService = {}

local WEAPON_MODEL_NAME = "EquippedWeaponModel"

-- Clean up any existing visual weapon model
function WeaponModelService.RemoveVisualWeapon(character: Model)
	local existing = character:FindFirstChild(WEAPON_MODEL_NAME)
	if existing then
		existing:Destroy()
	end
end

-- Equips procedural 3D model welded to character's hand
function WeaponModelService.EquipVisualWeapon(player: Player, weaponType: WeaponsConfig.WeaponType)
	local character = player.Character
	if not character then return end

	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not humanoid or humanoid.Health <= 0 then return end

	WeaponModelService.RemoveVisualWeapon(character)

	-- Find right hand (R15) or right arm (R6)
	local hand = (character:FindFirstChild("RightHand") :: BasePart?)
		or (character:FindFirstChild("Right Arm") :: BasePart?)
		or (character:FindFirstChild("HumanoidRootPart") :: BasePart?)

	if not hand then return end

	local isR15 = character:FindFirstChild("RightHand") ~= nil

	local model = Instance.new("Model")
	model.Name = WEAPON_MODEL_NAME

	if weaponType == "Katana" then
		WeaponModelService.BuildKatana(model, hand, isR15)
	elseif weaponType == "Pistol" then
		WeaponModelService.BuildPistol(model, hand, isR15)
	elseif weaponType == "Shotgun" then
		WeaponModelService.BuildShotgun(model, hand, isR15)
	elseif weaponType == "GrapplingBlade" then
		WeaponModelService.BuildGrapplingBlade(model, hand, isR15)
	end

	model.Parent = character
end

-- ==================== 1. KATANA ("NEON EDGE") ====================
function WeaponModelService.BuildKatana(model: Model, hand: BasePart, isR15: boolean)
	local stats = WeaponsConfig.Stats.Katana
	local neonColor = stats.NeonColor

	-- Handle / Hilt
	local hilt = Instance.new("Part")
	hilt.Name = "Handle"
	hilt.Size = Vector3.new(0.26, 1.25, 0.26)
	hilt.Color = Color3.fromRGB(25, 25, 30)
	hilt.Material = Enum.Material.SmoothPlastic
	hilt.CanCollide = false
	hilt.Massless = true
	hilt.Parent = model

	-- Tsuba (Guard)
	local guard = Instance.new("Part")
	guard.Name = "Guard"
	guard.Size = Vector3.new(0.65, 0.1, 0.5)
	guard.Color = neonColor
	guard.Material = Enum.Material.Neon
	guard.CanCollide = false
	guard.Massless = true
	guard.CFrame = hilt.CFrame * CFrame.new(0, 0.65, 0)
	guard.Parent = model

	local guardWeld = Instance.new("WeldConstraint")
	guardWeld.Part0 = hilt
	guardWeld.Part1 = guard
	guardWeld.Parent = guard

	-- Glowing Neon Blade
	local blade = Instance.new("Part")
	blade.Name = "Blade"
	blade.Size = Vector3.new(0.12, 3.8, 0.4)
	blade.Color = neonColor
	blade.Material = Enum.Material.Neon
	blade.CanCollide = false
	blade.Massless = true
	blade.CFrame = hilt.CFrame * CFrame.new(0, 2.55, -0.05)
	blade.Parent = model

	local bladeWeld = Instance.new("WeldConstraint")
	bladeWeld.Part0 = hilt
	bladeWeld.Part1 = blade
	bladeWeld.Parent = blade

	-- Neon Point Light
	local light = Instance.new("PointLight")
	light.Color = neonColor
	light.Range = 12
	light.Brightness = 2.2
	light.Parent = blade

	-- Motion Ribbon Trail
	local att0 = Instance.new("Attachment")
	att0.Position = Vector3.new(0, -1.8, 0)
	att0.Parent = blade

	local att1 = Instance.new("Attachment")
	att1.Position = Vector3.new(0, 1.8, 0)
	att1.Parent = blade

	local trail = Instance.new("Trail")
	trail.Attachment0 = att0
	trail.Attachment1 = att1
	trail.Color = ColorSequence.new(neonColor)
	trail.Lifetime = 0.25
	trail.Transparency = NumberSequence.new({
		NumberSequenceKeypoint.new(0, 0.2),
		NumberSequenceKeypoint.new(1, 1),
	})
	trail.LightEmission = 1
	trail.Parent = blade

	-- Weld Hilt to Hand
	local handWeld = Instance.new("Weld")
	handWeld.Name = "HandWeld"
	handWeld.Part0 = hand
	handWeld.Part1 = hilt
	if isR15 then
		handWeld.C0 = CFrame.new(0, -0.15, -0.1) * CFrame.Angles(math.rad(-90), math.rad(90), 0)
	else
		handWeld.C0 = CFrame.new(0, -1.0, 0) * CFrame.Angles(math.rad(-90), math.rad(90), 0)
	end
	handWeld.Parent = hilt
end

-- ==================== 2. PISTOL ("VIPER .45") ====================
function WeaponModelService.BuildPistol(model: Model, hand: BasePart, isR15: boolean)
	local stats = WeaponsConfig.Stats.Pistol
	local neonColor = stats.NeonColor

	local grip = Instance.new("Part")
	grip.Name = "Handle"
	grip.Size = Vector3.new(0.3, 0.75, 0.35)
	grip.Color = Color3.fromRGB(30, 30, 35)
	grip.Material = Enum.Material.SmoothPlastic
	grip.CanCollide = false
	grip.Massless = true
	grip.Parent = model

	local slide = Instance.new("Part")
	slide.Name = "Slide"
	slide.Size = Vector3.new(0.35, 0.45, 1.35)
	slide.Color = neonColor
	slide.Material = Enum.Material.Neon
	slide.CanCollide = false
	slide.Massless = true
	slide.CFrame = grip.CFrame * CFrame.new(0, 0.5, -0.3)
	slide.Parent = model

	local slideWeld = Instance.new("WeldConstraint")
	slideWeld.Part0 = grip
	slideWeld.Part1 = slide
	slideWeld.Parent = slide

	local light = Instance.new("PointLight")
	light.Color = neonColor
	light.Range = 8
	light.Brightness = 1.8
	light.Parent = slide

	local handWeld = Instance.new("Weld")
	handWeld.Name = "HandWeld"
	handWeld.Part0 = hand
	handWeld.Part1 = grip
	if isR15 then
		handWeld.C0 = CFrame.new(0, -0.1, -0.15) * CFrame.Angles(math.rad(-90), 0, 0)
	else
		handWeld.C0 = CFrame.new(0, -0.9, -0.2) * CFrame.Angles(math.rad(-90), 0, 0)
	end
	handWeld.Parent = grip
end

-- ==================== 3. SHOTGUN ("RIFT BREAKER") ====================
function WeaponModelService.BuildShotgun(model: Model, hand: BasePart, isR15: boolean)
	local stats = WeaponsConfig.Stats.Shotgun
	local neonColor = stats.NeonColor

	local receiver = Instance.new("Part")
	receiver.Name = "Handle"
	receiver.Size = Vector3.new(0.38, 0.65, 1.2)
	receiver.Color = Color3.fromRGB(30, 30, 35)
	receiver.Material = Enum.Material.SmoothPlastic
	receiver.CanCollide = false
	receiver.Massless = true
	receiver.Parent = model

	local barrel = Instance.new("Part")
	barrel.Name = "Barrel"
	barrel.Size = Vector3.new(0.42, 0.45, 2.2)
	barrel.Color = neonColor
	barrel.Material = Enum.Material.Neon
	barrel.CanCollide = false
	barrel.Massless = true
	barrel.CFrame = receiver.CFrame * CFrame.new(0, 0.2, -1.2)
	barrel.Parent = model

	local barrelWeld = Instance.new("WeldConstraint")
	barrelWeld.Part0 = receiver
	barrelWeld.Part1 = barrel
	barrelWeld.Parent = barrel

	local light = Instance.new("PointLight")
	light.Color = neonColor
	light.Range = 10
	light.Brightness = 2.0
	light.Parent = barrel

	local handWeld = Instance.new("Weld")
	handWeld.Name = "HandWeld"
	handWeld.Part0 = hand
	handWeld.Part1 = receiver
	if isR15 then
		handWeld.C0 = CFrame.new(0, -0.15, -0.25) * CFrame.Angles(math.rad(-85), 0, 0)
	else
		handWeld.C0 = CFrame.new(0, -0.9, -0.3) * CFrame.Angles(math.rad(-85), 0, 0)
	end
	handWeld.Parent = receiver
end

-- ==================== 4. GRAPPLING BLADE ("HOOK & FANG") ====================
function WeaponModelService.BuildGrapplingBlade(model: Model, hand: BasePart, isR15: boolean)
	local stats = WeaponsConfig.Stats.GrapplingBlade
	local neonColor = stats.NeonColor

	local gauntlet = Instance.new("Part")
	gauntlet.Name = "Handle"
	gauntlet.Size = Vector3.new(0.5, 0.9, 0.5)
	gauntlet.Color = Color3.fromRGB(20, 20, 25)
	gauntlet.Material = Enum.Material.SmoothPlastic
	gauntlet.CanCollide = false
	gauntlet.Massless = true
	gauntlet.Parent = model

	local blade = Instance.new("Part")
	blade.Name = "GrappleClaw"
	blade.Size = Vector3.new(0.15, 2.4, 0.6)
	blade.Color = neonColor
	blade.Material = Enum.Material.Neon
	blade.CanCollide = false
	blade.Massless = true
	blade.CFrame = gauntlet.CFrame * CFrame.new(0, 0.4, -0.9) * CFrame.Angles(math.rad(-35), 0, 0)
	blade.Parent = model

	local bladeWeld = Instance.new("WeldConstraint")
	bladeWeld.Part0 = gauntlet
	bladeWeld.Part1 = blade
	bladeWeld.Parent = blade

	local light = Instance.new("PointLight")
	light.Color = neonColor
	light.Range = 10
	light.Brightness = 2.0
	light.Parent = blade

	local handWeld = Instance.new("Weld")
	handWeld.Name = "HandWeld"
	handWeld.Part0 = hand
	handWeld.Part1 = gauntlet
	handWeld.C0 = CFrame.new(0, 0, 0)
	handWeld.Parent = gauntlet
end

return WeaponModelService
