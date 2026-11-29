--!strict
-- ServerScriptService/Server/Main.server.luau
-- Main Server bootstrap for BLADE & BULLET: Neon Rift Arena

local ServerScriptService = game:GetService("ServerScriptService")
local Lighting = game:GetService("Lighting")

local Services = ServerScriptService:WaitForChild("Server"):WaitForChild("Services")
local StreakService = require(Services:WaitForChild("StreakService"))
local CombatService = require(Services:WaitForChild("CombatService"))
local WeaponRotationService = require(Services:WaitForChild("WeaponRotationService"))

print("========================================")
print("[BLADE & BULLET] Initializing Server Systems...")

-- 1. Initialize core services in order of dependency
StreakService.Init()
CombatService.Init(StreakService)
WeaponRotationService.Init(CombatService)

-- 2. Setup Cyberpunk / Neon Lighting defaults if not already tuned
Lighting.ClockTime = 0 -- Midnight for neon glow
Lighting.Brightness = 1.2
Lighting.OutdoorAmbient = Color3.fromRGB(15, 15, 30)
Lighting.FogColor = Color3.fromRGB(10, 10, 25)
Lighting.FogEnd = 400
Lighting.FogStart = 50

-- Add Bloom for neon glow
local bloom = Lighting:FindFirstChildOfClass("BloomEffect")
if not bloom then
	bloom = Instance.new("BloomEffect")
	bloom.Intensity = 1.4
	bloom.Size = 24
	bloom.Threshold = 0.8
	bloom.Parent = Lighting
end

print("[BLADE & BULLET] Neon Rift Arena Server is LIVE!")
print("========================================")
