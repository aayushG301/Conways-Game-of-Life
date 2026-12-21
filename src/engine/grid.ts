import type { Grid } from "../types";

/** Creates a grid of the requested size with every cell dead. */
export const createEmptyGrid = (rows: number, cols: number): Grid =>
  Array.from({ length: rows }, () => Array<0 | 1>(cols).fill(0));

/** Counts the live cells in a grid. */
export const countAlive = (grid: Grid): number => {
  let alive = 0;

  for (const row of grid) {
    for (const cell of row) {
      if (cell === 1) alive++;
    }
  }

  return alive;
};
