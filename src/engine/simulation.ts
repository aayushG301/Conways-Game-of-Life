import countNeighbours from "./neighbours";
import applyRules from "./rules";

const nextGeneration = (grid: number[][]): number[][] => {
  if (grid.length === 0 || grid[0].length === 0) return [];
  const m = grid.length;
  const n = grid[0].length;
  let newGrid: number[][] = Array.from({ length: m }, () => Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const isAlive = grid[i][j] === 1;
      let neighbours = countNeighbours(i, j, m, n, grid);
      const status = applyRules(isAlive, neighbours);
      newGrid[i][j] = status ? 1 : 0;
    }
  }
  return newGrid;
};

export default nextGeneration;
