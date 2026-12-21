import type { BoundaryMode, Grid } from "../types";

/**
 * Counts the live neighbours of a cell.
 *
 * `finite` treats anything outside the grid as dead; `wrap` connects opposite
 * edges (toroidal grid).
 */
const countNeighbours = (
  row: number,
  col: number,
  grid: Grid,
  boundary: BoundaryMode = "finite",
): number => {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;

  if (rows === 0 || cols === 0) return 0;

  let neighbours = 0;

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;

      let r = row + dr;
      let c = col + dc;

      if (boundary === "wrap") {
        r = (r + rows) % rows;
        c = (c + cols) % cols;
      } else if (r < 0 || r >= rows || c < 0 || c >= cols) {
        continue;
      }

      if (grid[r][c] === 1) neighbours++;
    }
  }

  return neighbours;
};

export default countNeighbours;
