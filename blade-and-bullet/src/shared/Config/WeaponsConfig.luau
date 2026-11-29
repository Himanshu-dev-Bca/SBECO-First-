--!strict
-- ReplicatedStorage/Shared/Config/WeaponsConfig.luau
-- Weapon stats and properties for BLADE & BULLET: Neon Rift Arena

export type WeaponType = "Katana" | "Pistol" | "Shotgun" | "GrapplingBlade"

export type WeaponStats = {
	Name: string,
	Category: string,
	Description: string,
	BaseDamage: number,
	HeadshotMultiplier: number,
	FireRate: number,
	MaxRange: number,
	MagSize: number?,
	ReloadTime: number?,
	PelletCount: number?,
	ParryWindow: number?,
	PerfectParryWindow: number?,
	ParryCooldown: number?,
	DashCooldown: number?,
	DashDistance: number?,
	ComboResetTime: number?,
	NeonColor: Color3,
}

local WeaponsConfig: { [WeaponType]: WeaponStats } = {
	Katana = {
		Name = "Neon Edge",
		Category = "Melee",
		Description = "Close-range hyper-blade. 3-hit combo, Perfect Parry counterattack, Shift to Dash.",
		BaseDamage = 38, -- Combo 1: 38, Combo 2: 42, Combo 3: 57 + Knockback
		HeadshotMultiplier = 1.0,
		FireRate = 0.38,
		MaxRange = 14,
		ParryWindow = 0.35,        -- Total parry active duration
		PerfectParryWindow = 0.12, -- First 0.12s awards Perfect Parry + Counterattack buff
		ParryCooldown = 2.0,
		DashCooldown = 3.5,
		DashDistance = 32,
		ComboResetTime = 1.1,      -- Seconds before combo resets to strike 1
		NeonColor = Color3.fromRGB(0, 255, 204), -- Cyan / Neon Teal
	},
	Pistol = {
		Name = "Viper .45",
		Category = "Precision",
		Description = "Semi-auto precision handgun. High headshot rewards.",
		BaseDamage = 28,
		HeadshotMultiplier = 2.2, -- 61.6 damage on headshot
		FireRate = 0.22,
		MaxRange = 220,
		MagSize = 12,
		ReloadTime = 1.25,
		NeonColor = Color3.fromRGB(255, 0, 128), -- Neon Magenta
	},
	Shotgun = {
		Name = "Rift Breaker",
		Category = "Scatter",
		Description = "8-pellet blast. Devastating at point-blank range.",
		BaseDamage = 11, -- per pellet (up to 88 dmg)
		HeadshotMultiplier = 1.35,
		FireRate = 0.8,
		MaxRange = 65,
		MagSize = 5,
		ReloadTime = 2.0,
		PelletCount = 8,
		NeonColor = Color3.fromRGB(255, 170, 0), -- Neon Orange
	},
	GrapplingBlade = {
		Name = "Hook & Fang",
		Category = "Mobility Melee",
		Description = "Latch onto foes or arena zip-lines and reel in for a lethal strike.",
		BaseDamage = 55,
		HeadshotMultiplier = 1.0,
		FireRate = 0.65,
		MaxRange = 110,
		DashCooldown = 4.0,
		DashDistance = 45,
		NeonColor = Color3.fromRGB(170, 0, 255), -- Neon Purple
	},
}

-- List of weapon IDs available for the 60-second rotation loop
local RotationPool: { WeaponType } = {
	"Katana",
	"Pistol",
	"Shotgun",
	"GrapplingBlade",
}

return {
	Stats = WeaponsConfig,
	RotationPool = RotationPool,
	RotationIntervalSeconds = 60,
}
