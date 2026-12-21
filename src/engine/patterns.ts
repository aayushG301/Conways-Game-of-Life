import type { BoundaryMode, Grid, Pattern } from "../types";

/**
 * Preset patterns, stored as [row, col] offsets of their live cells relative to
 * the pattern's own top-left corner. Kept free of any UI concerns so they can
 * be reused and unit-tested directly.
 */
export const PATTERNS: readonly Pattern[] = [
  {
    id: "glider",
    name: "Glider",
    cells: [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 1],
      [2, 2],
    ],
  },
  {
    id: "blinker",
    name: "Blinker",
    cells: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
  },
  {
    id: "beacon",
    name: "Beacon",
    cells: [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
      [2, 2],
      [2, 3],
      [3, 2],
      [3, 3],
    ],
  },
  {
    id: "pulsar",
    name: "Pulsar",
    cells: [
      [0, 2], [0, 3], [0, 4], [0, 8], [0, 9], [0, 10],
      [2, 0], [2, 5], [2, 7], [2, 12],
      [3, 0], [3, 5], [3, 7], [3, 12],
      [4, 0], [4, 5], [4, 7], [4, 12],
      [5, 2], [5, 3], [5, 4], [5, 8], [5, 9], [5, 10],
      [7, 2], [7, 3], [7, 4], [7, 8], [7, 9], [7, 10],
      [8, 0], [8, 5], [8, 7], [8, 12],
      [9, 0], [9, 5], [9, 7], [9, 12],
      [10, 0], [10, 5], [10, 7], [10, 12],
      [12, 2], [12, 3], [12, 4], [12, 8], [12, 9], [12, 10],
    ],
  },
  {
    id: "lwss",
    name: "Lightweight Spaceship",
    cells: [
      [0, 1], [0, 4],
      [1, 0],
      [2, 0], [2, 4],
      [3, 0], [3, 1], [3, 2], [3, 3],
    ],
  },
  {
    id: "gosper-gun",
    name: "Gosper Glider Gun",
    cells: [
      [0, 24],
      [1, 22], [1, 24],
      [2, 12], [2, 13], [2, 20], [2, 21], [2, 34], [2, 35],
      [3, 11], [3, 15], [3, 20], [3, 21], [3, 34], [3, 35],
      [4, 0], [4, 1], [4, 10], [4, 16], [4, 20], [4, 21],
      [5, 0], [5, 1], [5, 10], [5, 15], [5, 17], [5, 18], [5, 24], [5, 26],
      [6, 10], [6, 16], [6, 24],
      [7, 11], [7, 15],
      [8, 12], [8, 13],
    ],
  },
];

const getPattern = (id: string): Pattern | undefined =>
  PATTERNS.find((pattern) => pattern.id === id);

/**
 * Returns a new grid with `pattern` merged onto it, centred on
 * (`centerRow`, `centerCol`). Existing live cells outside the pattern are kept.
 * Cells that fall outside a `finite` grid are dropped; `wrap` folds them back
 * onto the opposite edge.
 */
export const placePattern = (
  grid: Grid,
  pattern: Pattern,
  centerRow: number,
  centerCol: number,
  boundary: BoundaryMode = "finite",
): Grid => {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;

  if (rows === 0 || cols === 0) return grid;

  const height = Math.max(...pattern.cells.map(([row]) => row)) + 1;
  const width = Math.max(...pattern.cells.map(([, col]) => col)) + 1;
  const top = centerRow - Math.floor(height / 2);
  const left = centerCol - Math.floor(width / 2);

  const next = grid.map((row) => row.slice());

  for (const [dr, dc] of pattern.cells) {
    let row = top + dr;
    let col = left + dc;

    if (boundary === "wrap") {
      row = (row + rows) % rows;
      col = (col + cols) % cols;
    } else if (row < 0 || row >= rows || col < 0 || col >= cols) {
      continue;
    }

    next[row][col] = 1;
  }

  return next;
};

export { getPattern };
