# LONG HAUL

**Texas-to-Everywhere.** An American trucking game featuring interstate hauling, realistic trucks, customization, garages, convoys, and an expansive United States driving experience.

> Game repository only — no backend. Authentication, databases, APIs and live multiplayer services will live in a separate future backend repository.

## Play the lobby
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000

## Implemented (Milestone 1 — Lobby)
- Metallic LONG HAUL logo, Texas-to-Everywhere branding, animated highway scene
- Main menu: Play, Convoys, Garage, Settings, Credits
- Server browser with search, mode filter and server selection (**preview data — not live multiplayer**)
- Driver role selection (Owner-Operator, Company Driver, Convoy Leader, Heavy Haul)
- Vehicle selection: day/sleeper cabs; dry van, refrigerated, flatbed, tanker, livestock, heavy equipment (original LH trucks, no licensed brands)
- Settings & accessibility (graphics, large text, reduce motion, sound) saved on device
- Responsive phone + desktop layouts

## Planned
Driving world, interiors, customization/paint/liveries/wheels/engines, garages & dealerships, jobs/deliveries, cities, truck stops, weather, day/night, live convoy multiplayer (future backend).

## Structure
`index.html` · `src/` (core, game, vehicles, trailers, world, missions, multiplayer, ui) · `assets/` · `docs/` · `tests/`

## Tests
`node tests/test.mjs`

© Jayden Imel. See LICENSE.


## Playable browser game
Open `drive.html` — 3D Texas highway (Babylon.js), semi + dry van, traffic, jobs Dallas→Houston etc, WASD/touch, cameras. Cloudflare Worker in `cloudflare/` (`npx wrangler deploy`, needs sign-in).
