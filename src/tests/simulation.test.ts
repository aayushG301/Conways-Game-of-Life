import { describe, it, expect } from "vitest";
import nextGeneration from "../engine/simulation";
import type { Grid } from "../types";

describe("nextGeneration", () => {
  it("should kill a single isolated live cell", () => {
    const grid: Grid = [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ];

    const result = nextGeneration(grid);

    expect(result).toEqual([
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);
  });

  it("should preserve a 2x2 block (still life)", () => {
    const grid: Grid = [
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ];

    expect(nextGeneration(grid)).toEqual(grid);
  });

  it("should transform a blinker from vertical to horizontal", () => {
    const grid: Grid = [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ];

    expect(nextGeneration(grid)).toEqual([
      [0, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ]);
  });

  it("should transform a blinker back to vertical", () => {
    const grid: Grid = [
      [0, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ];

    expect(nextGeneration(grid)).toEqual([
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ]);
  });

  it("should not modify the original grid", () => {
    const grid: Grid = [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ];

    const original = grid.map((row) => [...row]);

    nextGeneration(grid);

    expect(grid).toEqual(original);
  });

  it("should return an empty grid for an empty input", () => {
    expect(nextGeneration([])).toEqual([]);
  });

  it("should support rectangular grids", () => {
    const grid: Grid = [
      [0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ];

    expect(nextGeneration(grid)).toEqual([
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });

  it("should connect opposite edges in toroidal mode", () => {
    const grid: Grid = [
      [1, 0, 0],
      [1, 0, 0],
      [1, 0, 0],
    ];

    // With finite edges the column collapses to a two-cell stub...
    expect(nextGeneration(grid, "finite")).toEqual([
      [0, 0, 0],
      [1, 1, 0],
      [0, 0, 0],
    ]);

    // ...while wrapping connects the top and bottom edges so the column
    // becomes a torus and the whole grid fills in.
    expect(nextGeneration(grid, "wrap")).toEqual([
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ]);
  });
});
