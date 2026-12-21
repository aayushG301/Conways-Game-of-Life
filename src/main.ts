import attachCellClick from "./renderer/handleCellClick";
import drawGrid, { PALETTE } from "./renderer/drawGrid";
import createSimulationController from "./controls/simulationControls";
import randomGrid from "./engine/randomGrid";
import { createEmptyGrid, countAlive } from "./engine/grid";
import { PATTERNS, getPattern, placePattern } from "./engine/patterns";
import type { Grid, GridState } from "./types";

const DEFAULT_ROWS = 30;
const DEFAULT_COLS = 30;
const MIN_DIMENSION = 5;
const MAX_DIMENSION = 100;
const BOARD_TARGET_PX = 600;
const MIN_CELL_SIZE = 4;
const MAX_CELL_SIZE = 24;
const MAX_DEVICE_PIXEL_RATIO = 2;

function requireElement<T extends Element>(
  selector: string,
  ctor: new () => T,
): T {
  const element = document.querySelector(selector);
  if (!(element instanceof ctor)) {
    throw new Error(`Expected element matching "${selector}"`);
  }
  return element;
}

function getContext2d(element: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = element.getContext("2d");
  if (!context) {
    throw new Error("Canvas 2D context unavailable");
  }
  return context;
}

const canvas = requireElement("#gridCanvas", HTMLCanvasElement);
const startBtn = requireElement("#startBtn", HTMLButtonElement);
const pauseBtn = requireElement("#pauseBtn", HTMLButtonElement);
const stepBtn = requireElement("#stepBtn", HTMLButtonElement);
const resetBtn = requireElement("#resetBtn", HTMLButtonElement);
const randomBtn = requireElement("#randomBtn", HTMLButtonElement);
const applySizeBtn = requireElement("#applySizeBtn", HTMLButtonElement);
const densitySelect = requireElement("#densitySelect", HTMLSelectElement);
const patternSelect = requireElement("#patternSelect", HTMLSelectElement);
const boundarySelect = requireElement("#boundarySelect", HTMLSelectElement);
const rowsInput = requireElement("#rowsInput", HTMLInputElement);
const colsInput = requireElement("#colsInput", HTMLInputElement);
const speedSlider = requireElement("#speedSlider", HTMLInputElement);
const speedValue = requireElement("#speedValue", HTMLElement);
const generationValue = requireElement("#generationValue", HTMLElement);
const populationValue = requireElement("#populationValue", HTMLElement);
const statusValue = requireElement("#statusValue", HTMLElement);
const patternHint = requireElement("#patternHint", HTMLElement);

const ctx = getContext2d(canvas);

const state: GridState = {
  grid: createEmptyGrid(DEFAULT_ROWS, DEFAULT_COLS),
  generation: 0,
  boundary: "finite",
};

let cellSize = MIN_CELL_SIZE;

const controller = createSimulationController(
  state,
  Number(speedSlider.value),
  sync,
);

function sync(): void {
  drawGrid(ctx, state.grid, cellSize, PALETTE);
  generationValue.textContent = String(state.generation);
  populationValue.textContent = String(countAlive(state.grid));

  const running = controller.isRunning();
  statusValue.textContent = running ? "Running" : "Paused";
  statusValue.dataset.state = running ? "running" : "paused";
  startBtn.disabled = running;
  pauseBtn.disabled = !running;
  stepBtn.disabled = running;
}

function computeCellSize(rows: number, cols: number): number {
  const raw = Math.floor(BOARD_TARGET_PX / Math.max(rows, cols));
  return Math.min(MAX_CELL_SIZE, Math.max(MIN_CELL_SIZE, raw));
}

/** Sizes the backing store for the current grid and applies the DPR transform. */
function resizeCanvas(): void {
  const rows = state.grid.length;
  const cols = state.grid[0].length;

  cellSize = computeCellSize(rows, cols);

  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO);
  canvas.width = cols * cellSize * dpr;
  canvas.height = rows * cellSize * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function replaceGrid(grid: Grid): void {
  state.grid = grid;
  state.generation = 0;
  sync();
}

function clampDimension(raw: string, fallback: number): number {
  const value = Math.trunc(Number(raw));
  if (raw.trim() === "" || !Number.isFinite(value)) return fallback;
  return Math.min(MAX_DIMENSION, Math.max(MIN_DIMENSION, value));
}

function populatePatternSelect(): void {
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "None (draw cells)";
  patternSelect.append(none);

  for (const pattern of PATTERNS) {
    const option = document.createElement("option");
    option.value = pattern.id;
    option.textContent = pattern.name;
    patternSelect.append(option);
  }
}

function updatePatternHint(): void {
  const pattern = getPattern(patternSelect.value);
  patternHint.textContent = pattern
    ? `Click the grid to place the ${pattern.name}`
    : "Click the grid to toggle cells";
}

startBtn.addEventListener("click", () => controller.start());

pauseBtn.addEventListener("click", () => controller.pause());

stepBtn.addEventListener("click", () => controller.step());

resetBtn.addEventListener("click", () => {
  controller.pause();
  replaceGrid(createEmptyGrid(state.grid.length, state.grid[0].length));
});

randomBtn.addEventListener("click", () => {
  controller.pause();
  const density = Number(densitySelect.value);
  replaceGrid(
    randomGrid(state.grid.length, state.grid[0].length, density),
  );
});

applySizeBtn.addEventListener("click", () => {
  const rows = clampDimension(rowsInput.value, state.grid.length);
  const cols = clampDimension(colsInput.value, state.grid[0].length);

  rowsInput.value = String(rows);
  colsInput.value = String(cols);

  controller.pause();
  state.grid = createEmptyGrid(rows, cols);
  state.generation = 0;
  resizeCanvas();
  sync();
});

boundarySelect.addEventListener("change", () => {
  state.boundary = boundarySelect.value === "wrap" ? "wrap" : "finite";
});

patternSelect.addEventListener("change", updatePatternHint);

speedSlider.addEventListener("input", () => {
  const interval = Number(speedSlider.value);
  speedValue.textContent = String(interval);
  controller.setSpeed(interval);
});

attachCellClick(canvas, () => state.grid, (row, col) => {
  const pattern = getPattern(patternSelect.value);

  if (pattern) {
    controller.pause();
    state.grid = placePattern(state.grid, pattern, row, col, state.boundary);
    state.generation = 0;
  } else {
    state.grid[row][col] = state.grid[row][col] === 1 ? 0 : 1;
  }

  sync();
});

rowsInput.value = String(DEFAULT_ROWS);
colsInput.value = String(DEFAULT_COLS);
speedValue.textContent = String(speedSlider.value);
populatePatternSelect();
resizeCanvas();
updatePatternHint();
sync();
