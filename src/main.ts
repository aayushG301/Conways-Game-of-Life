import drawGrid from "./renderer/drawGrid";
import handleCellClick from "./renderer/handleCellClick";
import { startSimulation, stopSimulation } from "./controls/simulationControls";

const ROWS = 30;
const COLS = 30;
const CELL_SIZE = 20;
const INTERVAL = 500;

const canvas = document.getElementById(
  "gridCanvas",
) as HTMLCanvasElement | null;

if (!canvas) {
  throw new Error("Canvas element not found");
}

canvas.width = COLS * CELL_SIZE;
canvas.height = ROWS * CELL_SIZE;

const ctx = canvas.getContext("2d");

if (!ctx) {
  throw new Error("Unable to get canvas rendering context");
}

const state = {
  grid: Array.from({ length: ROWS }, () => Array(COLS).fill(0)) as number[][],
};

drawGrid(ctx, state.grid, CELL_SIZE);

handleCellClick(state, CELL_SIZE);

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

if (!startBtn || !pauseBtn || !resetBtn) {
  throw new Error("Simulation buttons not found");
}

let timer: ReturnType<typeof setInterval> | null = null;

startBtn.addEventListener("click", () => {
  if (timer !== null) return;

  timer = startSimulation(state, INTERVAL, ctx, CELL_SIZE);
});

pauseBtn.addEventListener("click", () => {
  if (timer === null) return;

  stopSimulation(timer);
  timer = null;
});

resetBtn.addEventListener("click", () => {
  if (timer !== null) {
    stopSimulation(timer);
    timer = null;
  }

  state.grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));

  drawGrid(ctx, state.grid, CELL_SIZE);
});
