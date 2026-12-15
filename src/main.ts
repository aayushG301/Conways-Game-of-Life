import drawGrid from "./renderer/drawGrid";
import handleCellClick from "./renderer/handleCellClick";

const ROWS = 30;
const COLS = 30;
const CELL_SIZE = 20;

const canvas = document.getElementById("gridCanvas") as HTMLCanvasElement | null;

if (!canvas) {
  throw new Error("Canvas element not found");
}

canvas.width = COLS * CELL_SIZE;
canvas.height = ROWS * CELL_SIZE;

const grid: number[][] = Array.from(
  { length: ROWS },
  () => Array(COLS).fill(0)
);

const ctx = canvas.getContext("2d");

if (!ctx) {
  throw new Error("Unable to get canvas rendering context");
}

drawGrid(ctx, grid, CELL_SIZE);

handleCellClick(grid, CELL_SIZE);
