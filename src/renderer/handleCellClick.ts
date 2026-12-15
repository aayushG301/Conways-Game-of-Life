import drawGrid from "./drawGrid";

type GridState = {
  grid: number[][];
};

const handleCellClick = (state: GridState, cellSize: number): void => {
  const canvas = document.getElementById(
    "gridCanvas",
  ) as HTMLCanvasElement | null;

  if (!canvas) {
    console.error("Canvas element not found");
    return;
  }

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    console.error("Canvas rendering context unavailable");
    return;
  }

  canvas.addEventListener("click", (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const col = Math.floor((x * scaleX) / cellSize);
    const row = Math.floor((y * scaleY) / cellSize);

    if (
      row < 0 ||
      row >= state.grid.length ||
      col < 0 ||
      col >= state.grid[row].length
    ) {
      return;
    }

    state.grid[row][col] = state.grid[row][col] === 1 ? 0 : 1;

    drawGrid(ctx, state.grid, cellSize);
  });
};

export default handleCellClick;
