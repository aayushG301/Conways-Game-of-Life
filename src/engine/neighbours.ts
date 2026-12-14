const countNeighbours = (
  row: number,
  col: number,
  m: number,
  n: number,
  grid: number[][],
): number => {
  let neighbours = 0;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const newRow = row + dr;
      const newCol = col + dc;
      if (newRow >= 0 && newRow < m && newCol >= 0 && newCol < n) {
        if (grid[newRow][newCol] === 1) {
          neighbours++;
        }
      }
    }
  }

  return neighbours;
};

export default countNeighbours;