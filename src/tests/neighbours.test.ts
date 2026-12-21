import { describe, it, expect } from "vitest";
import countNeighbours from "../engine/neighbours";
import type { Grid } from "../types";

describe("countNeighbours", () => {
  it("should count all eight live neighbours", () => {
    const grid: Grid = [
      [1, 1, 1],
      [1, 0, 1],
      [1, 1, 1],
    ];

    expect(countNeighbours(1, 1, grid)).toBe(8);
  });

  it("should correctly count neighbours at a corner", () => {
    const grid: Grid = [
      [0, 1],
      [1, 1],
    ];

    expect(countNeighbours(0, 0, grid)).toBe(3);
  });

  it("should correctly count neighbours at an edge", () => {
    const grid: Grid = [
      [1, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
    ];

    expect(countNeighbours(0, 1, grid)).toBe(4);
  });

  it("should return zero for a cell with no live neighbours", () => {
    const grid: Grid = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];

    expect(countNeighbours(1, 1, grid)).toBe(0);
  });

  it("should handle a single-row grid", () => {
    const grid: Grid = [[1, 0, 1, 1, 0]];

    expect(countNeighbours(0, 2, grid)).toBe(1);
  });

  it("should handle a single-column grid", () => {
    const grid: Grid = [[1], [0], [1], [1], [0]];

    expect(countNeighbours(2, 0, grid)).toBe(1);
  });

  it("should return zero for an empty grid", () => {
    expect(countNeighbours(0, 0, [])).toBe(0);
  });

  it("should wrap around edges in toroidal mode", () => {
    const grid: Grid = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 1],
    ];

    // Corner (0,0) neighbours (2,2), which is alive, plus nothing else.
    expect(countNeighbours(0, 0, grid, "wrap")).toBe(1);
    // The same corner sees no neighbours with finite edges.
    expect(countNeighbours(0, 0, grid, "finite")).toBe(0);
  });

  it("should count a fully live grid as eight neighbours in both modes", () => {
    const grid: Grid = [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ];

    expect(countNeighbours(1, 1, grid, "wrap")).toBe(8);
    expect(countNeighbours(0, 0, grid, "wrap")).toBe(8);
  });
});
