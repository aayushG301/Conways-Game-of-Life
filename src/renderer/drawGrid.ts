const drawGrid = (
  ctx: CanvasRenderingContext2D,
  grid: number[][],
  cellSize: number,
): void => {
  if (grid.length === 0 || grid[0].length === 0) {
    return;
  }

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const x = col * cellSize;
      const y = row * cellSize;

      if (grid[row][col] === 1) {
        ctx.fillStyle = "green";
      } else {
        ctx.fillStyle = "white";
      }

      ctx.fillRect(x, y, cellSize, cellSize);
    }
  }

  ctx.lineWidth = 1;
  ctx.strokeStyle = "black";
  ctx.beginPath();

  for (let col = 0; col <= grid[0].length; col++) {
    ctx.moveTo(col * cellSize, 0);
    ctx.lineTo(col * cellSize, grid.length * cellSize);
  }
  for (let row = 0; row <= grid.length; row++) {
    ctx.moveTo(0, row * cellSize);
    ctx.lineTo(grid[0].length * cellSize, row * cellSize);
  }
  ctx.stroke();
};

export default drawGrid;