--!strict
-- ReplicatedStorage/Shared/Config/StreakConfig.luau
-- Kill streak tiers, rewards, and multipliers for BLADE & BULLET

export type StreakTier = {
	KillsRequired: number,
	Title: string,
	SpeedBonus: number,
	ExtraMaxHealth: number,
	BountyCoins: number,
	NeonColor: Color3,
	AnnouncementText: string,
}

local StreakConfig: { [number]: StreakTier } = {
	[3] = {
		KillsRequired = 3,
		Title = "RAPID",
		SpeedBonus = 8, -- Base 16 -> 24 WalkSpeed
		ExtraMaxHealth = 0,
		BountyCoins = 50,
		NeonColor = Color3.fromRGB(0, 240, 255), -- Electric Cyan
		AnnouncementText = "is on a Rampage! (+Speed)",
	},
	[5] = {
		KillsRequired = 5,
		Title = "WANTED",
		SpeedBonus = 8,
		ExtraMaxHealth = 25,
		BountyCoins = 150,
		NeonColor = Color3.fromRGB(255, 30, 70), -- Crimson Neon
		AnnouncementText = "is now WANTED! 2x BOUNTY on their head!",
	},
	[10] = {
		KillsRequired = 10,
		Title = "ARENA BOSS",
		SpeedBonus = 12, -- 28 WalkSpeed
		ExtraMaxHealth = 125, -- 225 Total HP
		BountyCoins = 500,
		NeonColor = Color3.fromRGB(255, 215, 0), -- Radiant Gold
		AnnouncementText = "has evolved into the ARENA BOSS! Take them down for massive rewards!",
	},
}

return {
	Tiers = StreakConfig,
	BaseWalkSpeed = 16,
	BaseMaxHealth = 100,
}
