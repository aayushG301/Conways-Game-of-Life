import type { Grid } from "../types";

type CellHandler = (row: number, col: number) => void;

/**
 * Attaches a single click listener that maps a pointer position to a cell.
 *
 * The grid is read through `getGrid` on every click so the handler never holds
 * a stale reference after the grid is replaced or resized, and the maths use
 * the grid's own dimensions so CSS scaling and high-DPI backing stores are
 * both handled correctly.
 */
const attachCellClick = (
  canvas: HTMLCanvasElement,
  getGrid: () => Grid,
  onCell: CellHandler,
): void => {
  canvas.addEventListener("click", (event: MouseEvent) => {
    const grid = getGrid();
    const rows = grid.length;
    const cols = rows === 0 ? 0 : grid[0].length;

    if (rows === 0 || cols === 0) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const col = Math.floor(((event.clientX - rect.left) / rect.width) * cols);
    const row = Math.floor(((event.clientY - rect.top) / rect.height) * rows);

    if (row < 0 || row >= rows || col < 0 || col >= cols) return;

    onCell(row, col);
  });
};

export default attachCellClick;
