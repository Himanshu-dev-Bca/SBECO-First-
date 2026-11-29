# BLADE & BULLET: Neon Rift Arena ⚔️🔫

> Fast-paced, clip-worthy cyberpunk arena shooter where weapon loadouts force-swap every 60 seconds!

---

## 📁 Project Structure

```
blade-and-bullet/
├── default.project.json             <-- Rojo configuration file
├── src/
│   ├── shared/                      <-- Maps to ReplicatedStorage.Shared
│   │   ├── Config/
│   │   │   ├── WeaponsConfig.luau   <-- Katana, Pistol, Shotgun, Grappling Blade stats
│   │   │   └── StreakConfig.luau    <-- 3-kill speed, 5-kill Wanted, 10-kill Boss stats
│   │   └── Network/
│   │       └── Remotes.luau         <-- Auto-instantiating RemoteEvents / Functions
│   │
│   ├── server/                      <-- Maps to ServerScriptService.Server
│   │   ├── Main.server.luau         <-- Server entry point & Neon Lighting setup
│   │   └── Services/
│   │       ├── CombatService.luau   <-- Authoritative hit detection & 0.35s parry logic
│   │       ├── StreakService.luau   <-- Killstreaks, Wanted billboards & Boss mode
│   │       ├── WeaponModelService.luau <-- Procedural 3D glowing weapons & light trails
│   │       └── WeaponRotationService.luau <-- 60-second universal weapon swap engine
│   │
│   └── client/                      <-- Maps to StarterPlayer.StarterPlayerScripts.Client
│       ├── Controllers/
│       │   └── CombatController.client.luau <-- Attack, Dash-Slash, Parry, FOV slow-mo
│       └── UI/
│           └── HUDController.client.luau   <-- Procedural Cyberpunk HUD, Timer & Announcer
```

---

## 🚀 How to Load into Roblox Studio

### Method 1: Instant Rojo Sync (Recommended)
1. Install the **Rojo** plugin in Roblox Studio and the Rojo CLI (`cargo install rojo` or via Aftman/Foreman).
2. Open terminal in the `blade-and-bullet/` folder and run:
   ```bash
   rojo serve
   ```
3. In Roblox Studio, open an empty baseplate and click **Connect** on the Rojo plugin. All files will sync into your place instantly.

### Method 2: Direct Copy & Paste
If you prefer not using Rojo, copy the files directly into Roblox Studio Explorer:

1. **ReplicatedStorage**:
   - Create a Folder named `Shared`.
   - Inside `Shared`, create a Folder named `Config`, and add two `ModuleScript`s:
     - `WeaponsConfig` (paste `WeaponsConfig.luau`)
     - `StreakConfig` (paste `StreakConfig.luau`)
   - Inside `Shared`, create a Folder named `Network`, and add a `ModuleScript`:
     - `Remotes` (paste `Remotes.luau`)

2. **ServerScriptService**:
   - Create a Folder named `Server`.
   - Inside `Server`, add a regular `Script` named `Main` (paste `Main.server.luau`).
   - Inside `Server`, create a Folder named `Services`, and add four `ModuleScript`s:
     - `CombatService` (paste `CombatService.luau`)
     - `StreakService` (paste `StreakService.luau`)
     - `WeaponModelService` (paste `WeaponModelService.luau`)
     - `WeaponRotationService` (paste `WeaponRotationService.luau`)

3. **StarterPlayer > StarterPlayerScripts**:
   - Create a Folder named `Client`.
   - Inside `Client`, create a Folder named `Controllers`, and add a `LocalScript`:
     - `CombatController` (paste `CombatController.client.luau`)
   - Inside `Client`, create a Folder named `UI`, and add a `LocalScript`:
     - `HUDController` (paste `HUDController.client.luau`)

---

## 🎮 Controls & Gameplay Mechanics

| Action | Control (PC) | Effect |
| :--- | :--- | :--- |
| **Attack / Shoot** | `Left Click` | Swings blade or fires current firearm |
| **Parry** | `Right Click` or `F` | 0.35s window. Completely negates damage & stuns the attacker! |
| **Dash-Slash** | `Left Shift` or `Q` | High-speed forward thrust with camera FOV punch |
| **Weapon Rotation** | *Automatic* | Every 60s, all players get rotated into a new weapon |

---

## 🌟 Killstreak Tiers

- **3 Kills (RAPID)**: +8 WalkSpeed boost + cyan speed trail.
- **5 Kills (WANTED)**: Floating global billboard over head visible through walls + 2x bounty payout for whoever eliminates you.
- **10 Kills (ARENA BOSS)**: 225 Max Health + golden crown aura + 5x bounty payout for whoever claims the takedown!
