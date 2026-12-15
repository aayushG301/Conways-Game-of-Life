import drawGrid from "../renderer/drawGrid";
import nextGeneration from "../engine/simulation";

type GridState = {
  grid: number[][];
};

const startSimulation = (
  state: GridState,
  interval: number,
  ctx: CanvasRenderingContext2D,
  cellSize: number,
): ReturnType<typeof setInterval> => {
  const timer = setInterval(() => {
    state.grid = nextGeneration(state.grid);
    drawGrid(ctx, state.grid, cellSize);
  }, interval);

  return timer;
};

const stopSimulation = (timer: ReturnType<typeof setInterval>): void => {
  clearInterval(timer);
};

export { startSimulation, stopSimulation };
