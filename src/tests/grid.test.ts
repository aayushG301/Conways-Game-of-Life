import { describe, it, expect } from "vitest";
import { createEmptyGrid, countAlive } from "../engine/grid";
import type { Grid } from "../types";

describe("createEmptyGrid", () => {
  it("should create a grid with the requested dimensions", () => {
    const grid = createEmptyGrid(4, 6);

    expect(grid).toHaveLength(4);
    expect(grid[0]).toHaveLength(6);
  });

  it("should fill every cell with 0", () => {
    const grid = createEmptyGrid(3, 3);

    expect(grid.flat().every((cell) => cell === 0)).toBe(true);
  });

  it("should give every row an independent array", () => {
    const grid = createEmptyGrid(2, 2);
    grid[0][0] = 1;

    expect(grid[1][0]).toBe(0);
  });

  it("should handle zero dimensions", () => {
    expect(createEmptyGrid(0, 5)).toEqual([]);
    expect(createEmptyGrid(5, 0)).toEqual([[], [], [], [], []]);
  });
});

describe("countAlive", () => {
  it("should count the live cells", () => {
    const grid: Grid = [
      [1, 0, 1],
      [0, 1, 0],
      [1, 1, 0],
    ];

    expect(countAlive(grid)).toBe(5);
  });

  it("should return zero for an empty grid", () => {
    expect(countAlive(createEmptyGrid(4, 4))).toBe(0);
  });
});
