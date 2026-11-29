--!strict
-- ReplicatedStorage/Shared/Network/Remotes.luau
-- Centralized RemoteEvent and RemoteFunction manager for Blade & Bullet

local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local FOLDER_NAME = "BladeAndBulletRemotes"

local RemotesFolder: Folder
if RunService:IsServer() then
	RemotesFolder = (ReplicatedStorage:FindFirstChild(FOLDER_NAME) :: Folder) or Instance.new("Folder")
	RemotesFolder.Name = FOLDER_NAME
	RemotesFolder.Parent = ReplicatedStorage
else
	RemotesFolder = (ReplicatedStorage:WaitForChild(FOLDER_NAME, 10) :: Folder)
		or (ReplicatedStorage:FindFirstChild(FOLDER_NAME) :: Folder)
end

local Remotes = {}

function Remotes.GetEvent(eventName: string): RemoteEvent
	local existing = RemotesFolder:FindFirstChild(eventName) :: RemoteEvent?
	if existing then
		return existing
	end

	if RunService:IsServer() then
		local newEvent = Instance.new("RemoteEvent")
		newEvent.Name = eventName
		newEvent.Parent = RemotesFolder
		return newEvent
	else
		return RemotesFolder:WaitForChild(eventName, 10) :: RemoteEvent
	end
end

function Remotes.GetFunction(funcName: string): RemoteFunction
	local existing = RemotesFolder:FindFirstChild(funcName) :: RemoteFunction?
	if existing then
		return existing
	end

	if RunService:IsServer() then
		local newFunc = Instance.new("RemoteFunction")
		newFunc.Name = funcName
		newFunc.Parent = RemotesFolder
		return newFunc
	else
		return RemotesFolder:WaitForChild(funcName, 10) :: RemoteFunction
	end
end

return {
	-- Remote names constants
	Events = {
		RequestAttack = "RequestAttack",       -- Client -> Server: Player swings/shoots
		RequestParry = "RequestParry",         -- Client -> Server: Player holds parry
		AttackReplicated = "AttackReplicated", -- Server -> Clients: Visual FX, audio, tracer
		DamageDealt = "DamageDealt",           -- Server -> Attacker: Hitmarker & damage numbers
		ParrySuccess = "ParrySuccess",         -- Server -> Clients: Spark effect & sound
		CounterattackState = "CounterattackState", -- Server -> Client: Counterattack critical window active
		KnockbackApplied = "KnockbackApplied", -- Server -> Client: Physical knockback impulse
		WeaponRotated = "WeaponRotated",       -- Server -> Clients: New weapon forced
		RotationTimer = "RotationTimer",       -- Server -> Clients: Countdown sync
		StreakUpdated = "StreakUpdated",       -- Server -> Clients: Kills, Wanted, Boss state
		PlayerKilled = "PlayerKilled",         -- Server -> Clients: Kill feed announcement
	},
	GetEvent = Remotes.GetEvent,
	GetFunction = Remotes.GetFunction,
}
