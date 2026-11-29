--!strict
-- ServerScriptService/Server/Services/WeaponRotationService.luau
-- 60-Second Arena Weapon Shift: Forces universal loadout changes across all players

local Players = game:GetService("Players")

local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local WeaponsConfig = require(Shared.Config.WeaponsConfig)
local Remotes = require(Shared.Network.Remotes)

local WeaponRotationService = {}

local currentWeaponIndex = 1
local currentWeapon: WeaponsConfig.WeaponType = "Katana"
local timeRemaining = WeaponsConfig.RotationIntervalSeconds

local CombatService = nil

function WeaponRotationService.Init(combatServiceRef: any)
	CombatService = combatServiceRef

	-- Assign weapon on spawn
	Players.PlayerAdded:Connect(function(player)
		player.CharacterAdded:Connect(function()
			task.wait(0.2)
			CombatService.SetPlayerWeapon(player, currentWeapon)
			local WeaponRotatedEvent = Remotes.GetEvent(Remotes.Events.WeaponRotated)
			WeaponRotatedEvent:FireClient(player, currentWeapon)
		end)
	end)

	-- Start the 60s rotation loop
	task.spawn(WeaponRotationService.StartRotationLoop)
end

function WeaponRotationService.GetCurrentWeapon(): WeaponsConfig.WeaponType
	return currentWeapon
end

function WeaponRotationService.StartRotationLoop()
	local RotationTimerEvent = Remotes.GetEvent(Remotes.Events.RotationTimer)
	local WeaponRotatedEvent = Remotes.GetEvent(Remotes.Events.WeaponRotated)

	while true do
		timeRemaining = WeaponsConfig.RotationIntervalSeconds

		while timeRemaining > 0 do
			RotationTimerEvent:FireAllClients(timeRemaining, currentWeapon)
			task.wait(1)
			timeRemaining -= 1
		end

		-- Pick next weapon from pool (ensure it is different from current)
		local pool = WeaponsConfig.RotationPool
		local nextIndex = currentWeaponIndex
		repeat
			nextIndex = math.random(1, #pool)
		until #pool <= 1 or nextIndex ~= currentWeaponIndex

		currentWeaponIndex = nextIndex
		currentWeapon = pool[currentWeaponIndex]

		-- Swap all active players to the new weapon
		for _, player in ipairs(Players:GetPlayers()) do
			if CombatService then
				CombatService.SetPlayerWeapon(player, currentWeapon)
			end
		end

		-- Notify all clients of new weapon
		WeaponRotatedEvent:FireAllClients(currentWeapon)
	end
end

return WeaponRotationService
