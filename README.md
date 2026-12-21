# Conway's Game of Life

An interactive implementation of John Conway's Game of Life built with TypeScript, Vite, and the HTML Canvas API.

## Rules

Every cell on the 2D grid is either **alive** or **dead** and evolves simultaneously in discrete generations based on its eight neighbours:

1. **Underpopulation**: A live cell with fewer than 2 live neighbours dies.
2. **Survival**: A live cell with 2 or 3 live neighbours survives to the next generation.
3. **Overpopulation**: A live cell with more than 3 live neighbours dies.
4. **Reproduction**: A dead cell with exactly 3 live neighbours becomes alive.

## Features

- **Interactive Canvas Grid**: Click any cell to toggle it alive/dead, with high-DPI support and accurate coordinate mapping under CSS scaling.
- **Simulation Controls**: Start, Pause, Step (single generation), Reset, and adjustable speed (100 ms – 1000 ms) via a vertical slider.
- **Live Statistics**: Real-time Generation counter, Living Population counter, and Running/Paused status indicator.
- **Randomisation**: Generate random grids with selectable population density (10%, 20%, 30%, 50%, 70%, 90%).
- **Preset Patterns**: Place Glider, Blinker, Beacon, Pulsar, Lightweight Spaceship (LWSS), and Gosper Glider Gun.
- **Configurable Grid**: Customise rows and columns (5–100) and switch between **Finite** and **Toroidal (wrap)** boundary modes.

## Tech Stack

- TypeScript (strict mode)
- Vite
- HTML5 Canvas API
- Vitest

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm test` — Run unit tests with Vitest
- `npm run build` — Build the production bundle into `dist/`

## Project Structure

```text
src/
├── main.ts                      # App entry point, DOM wiring, canvas sizing
├── types.ts                     # Shared TypeScript interfaces and types
├── controls/
│   └── simulationControls.ts    # Single-timer simulation controller
├── engine/
│   ├── grid.ts                  # Grid creation and population counting
│   ├── neighbours.ts            # Finite & toroidal neighbour counting
│   ├── patterns.ts              # Preset pattern definitions and placement
│   ├── randomGrid.ts            # Random grid generation by density
│   ├── rules.ts                 # Conway's 4 rules
│   └── simulation.ts            # Next-generation calculation
├── renderer/
│   ├── drawGrid.ts              # Canvas 2D grid renderer
│   └── handleCellClick.ts       # Scaled pointer-to-cell click handler
└── tests/                       # Vitest unit test suite
```

## License

[MIT](LICENSE)
