import type { Grid } from "../types";

/**
 * Creates a random grid where each cell is alive with probability `density`
 * (0–1). `density` is clamped to a valid range.
 */
const randomGrid = (rows: number, cols: number, density = 0.3): Grid => {
  const probability = Math.min(1, Math.max(0, density));

  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, (): 0 | 1 =>
      Math.random() < probability ? 1 : 0,
    ),
  );
};

export default randomGrid;
