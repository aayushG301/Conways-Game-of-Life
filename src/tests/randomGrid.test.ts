import { describe, it, expect } from "vitest";
import randomGrid from "../engine/randomGrid";

describe("randomGrid", () => {
  it("should create a grid with the requested dimensions", () => {
    const grid = randomGrid(7, 11);

    expect(grid).toHaveLength(7);
    expect(grid.every((row) => row.length === 11)).toBe(true);
  });

  it("should only produce valid cell values", () => {
    const grid = randomGrid(20, 20);

    expect(grid.flat().every((cell) => cell === 0 || cell === 1)).toBe(true);
  });

  it("should produce no living cells at density 0", () => {
    const grid = randomGrid(15, 15, 0);

    expect(grid.flat().every((cell) => cell === 0)).toBe(true);
  });

  it("should fill every cell at density 1", () => {
    const grid = randomGrid(15, 15, 1);

    expect(grid.flat().every((cell) => cell === 1)).toBe(true);
  });

  it("should roughly respect the requested density", () => {
    const grid = randomGrid(100, 100, 0.5);
    const alive = grid.flat().filter((cell) => cell === 1).length;

    // 10,000 cells at 0.5 gives a comfortably tight bound.
    expect(alive).toBeGreaterThan(4000);
    expect(alive).toBeLessThan(6000);
  });

  it("should clamp densities outside 0-1", () => {
    expect(randomGrid(5, 5, -1).flat().every((cell) => cell === 0)).toBe(true);
    expect(randomGrid(5, 5, 2).flat().every((cell) => cell === 1)).toBe(true);
  });
});
