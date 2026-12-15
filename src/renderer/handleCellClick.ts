import drawGrid from "./drawGrid";

const handleCellClick = (grid: number[][], cellSize: number): void => {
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

    if (row < 0 || row >= grid.length || col < 0 || col >= grid[row].length) {
      return;
    }

    grid[row][col] = grid[row][col] === 1 ? 0 : 1;

    drawGrid(ctx, grid, cellSize);
  });
};

export default handleCellClick;
