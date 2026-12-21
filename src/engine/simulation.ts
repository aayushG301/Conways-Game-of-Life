import countNeighbours from "./neighbours";
import applyRules from "./rules";
import type { BoundaryMode, Grid } from "../types";

/**
 * Computes the next generation. Returns a new grid and never mutates the input.
 */
const nextGeneration = (
  grid: Grid,
  boundary: BoundaryMode = "finite",
): Grid => {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;

  if (rows === 0 || cols === 0) return [];

  const next: Grid = Array.from({ length: rows }, () =>
    Array<0 | 1>(cols).fill(0),
  );

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const isAlive = grid[row][col] === 1;
      const neighbours = countNeighbours(row, col, grid, boundary);
      next[row][col] = applyRules(isAlive, neighbours) ? 1 : 0;
    }
  }

  return next;
};

export default nextGeneration;
