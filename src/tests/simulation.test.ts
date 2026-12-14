import { describe, it, expect } from "vitest";
import nextGeneration from "../engine/simulation";

describe("nextGeneration", () => {
  it("should kill a single isolated live cell", () => {
    const grid = [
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
    const grid = [
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ];

    expect(nextGeneration(grid)).toEqual(grid);
  });

  it("should transform a blinker from vertical to horizontal", () => {
    const grid = [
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
    const grid = [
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
    const grid = [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ];

    const original = grid.map((row) => [...row]);

    nextGeneration(grid);

    expect(grid).toEqual(original);
  });
});
