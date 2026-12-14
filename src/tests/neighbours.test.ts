import { describe, it, expect } from "vitest";
import countNeighbours from "../engine/neighbours";

describe("countNeighbours", () => {
  it("should count all eight live neighbours", () => {
    const grid = [
      [1, 1, 1],
      [1, 0, 1],
      [1, 1, 1],
    ];

    expect(countNeighbours(1, 1, 3, 3, grid)).toBe(8);
  });

  it("should correctly count neighbours at a corner", () => {
    const grid = [
      [0, 1],
      [1, 1],
    ];

    expect(countNeighbours(0, 0, 2, 2, grid)).toBe(3);
  });

  it("should correctly count neighbours at an edge", () => {
    const grid = [
      [1, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
    ];

    expect(countNeighbours(0, 1, 3, 3, grid)).toBe(4);
  });

  it("should return zero for a cell with no live neighbours", () => {
    const grid = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];

    expect(countNeighbours(1, 1, 3, 3, grid)).toBe(0);
  });

  it("should handle a single-row grid", () => {
    const grid = [[1, 0, 1, 1, 0]];

    expect(countNeighbours(0, 2, 1, 5, grid)).toBe(1);
  });

  it("should handle a single-column grid", () => {
    const grid = [[1], [0], [1], [1], [0]];

    expect(countNeighbours(2, 0, 5, 1, grid)).toBe(1);
  });
});
