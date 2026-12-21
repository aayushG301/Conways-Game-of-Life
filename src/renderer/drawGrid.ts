import type { Grid } from "../types";

/** Colours used when painting the grid. */
export interface Palette {
  alive: string;
  dead: string;
  line: string;
}

export const PALETTE: Palette = {
  alive: "#e2703a",
  dead: "#fffdf7",
  line: "#ecdfcc",
};

/** Cells smaller than this get no grid lines, otherwise they blur together. */
const MIN_CELL_SIZE_FOR_GRID_LINES = 5;

/**
 * Paints a grid onto a 2D canvas context. Coordinates are expressed in logical
 * (CSS) pixels, so callers can apply a device-pixel-ratio transform first.
 */
const drawGrid = (
  ctx: CanvasRenderingContext2D,
  grid: Grid,
  cellSize: number,
  palette: Palette,
): void => {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;

  if (rows === 0 || cols === 0) return;

  const width = cols * cellSize;
  const height = rows * cellSize;

  ctx.fillStyle = palette.dead;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = palette.alive;
  for (let row = 0; row < rows; row++) {
    const line = grid[row];
    for (let col = 0; col < cols; col++) {
      if (line[col] === 1) {
        ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  }

  if (cellSize < MIN_CELL_SIZE_FOR_GRID_LINES) return;

  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.line;
  ctx.beginPath();

  for (let col = 0; col <= cols; col++) {
    ctx.moveTo(col * cellSize, 0);
    ctx.lineTo(col * cellSize, height);
  }
  for (let row = 0; row <= rows; row++) {
    ctx.moveTo(0, row * cellSize);
    ctx.lineTo(width, row * cellSize);
  }

  ctx.stroke();
};

export default drawGrid;
