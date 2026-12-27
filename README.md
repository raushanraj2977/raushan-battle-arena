# RAUSHAN ROY — BATTLE ARENA (Prototype)

This is a small, browser-based online multiplayer starter prototype. It is not yet a PUBG-quality 3D game or a mobile-store app.

## Run locally
1. Install Node.js (18 or newer).
2. Extract this folder.
3. Open a terminal in this folder and run:
   `npm install`
   `npm start`
4. Open `http://localhost:3000` in a browser.

## Test multiplayer
- Keep the server running.
- Open the page in two browser tabs or on two devices on the same reachable network.
- For internet play across different networks, deploy the Node server to a public host with WebSocket support and HTTPS/WSS.
- Do not expose a development server directly to the public internet without adding authentication, validation, rate limits, moderation, and production security.

## Included
- WebSocket-based live player positions and join/leave updates.
- Player display name and avatar colour.
- Four map selectors: Bihar, Delhi, Lucknow, Rajasthan.
- Keyboard and touch movement controls.

## Not included yet
- Unreal Engine 5 3D graphics, real landmarks/terrain, character photo-to-avatar generation,
  outfit inventory, matchmaking, accounts, anti-cheat, voice chat, persistent data,
  mobile builds, or app-store publishing.
- The maps are currently named prototype arenas, not accurate geographic recreations.
- This prototype uses harmless abstract arena movement; no real-world weapon handling is modeled.

## Production roadmap
1. Build the full 3D game in Unreal Engine 5.
2. Add secure accounts and matchmaking.
3. Host authoritative dedicated game servers in suitable regions.
4. Add privacy-safe, optional avatar photo processing and manual customization.
5. Optimize and test on supported Android and iPhone devices.
