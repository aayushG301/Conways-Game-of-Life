import { describe, it, expect } from "vitest";
import { PATTERNS, getPattern, placePattern } from "../engine/patterns";
import { createEmptyGrid, countAlive } from "../engine/grid";
import type { Pattern } from "../types";

describe("PATTERNS", () => {
  it("should expose the required preset patterns", () => {
    const ids = PATTERNS.map((pattern) => pattern.id);

    expect(ids).toEqual(
      expect.arrayContaining([
        "glider",
        "blinker",
        "beacon",
        "pulsar",
        "lwss",
        "gosper-gun",
      ]),
    );
  });

  it("should give every pattern a name and at least one cell", () => {
    for (const pattern of PATTERNS) {
      expect(pattern.name.length).toBeGreaterThan(0);
      expect(pattern.cells.length).toBeGreaterThan(0);
    }
  });
});

describe("getPattern", () => {
  it("should find a pattern by id", () => {
    expect(getPattern("glider")?.name).toBe("Glider");
  });

  it("should return undefined for an unknown id", () => {
    expect(getPattern("does-not-exist")).toBeUndefined();
  });
});

describe("placePattern", () => {
  const blinker: Pattern = {
    id: "blinker",
    name: "Blinker",
    cells: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
  };

  it("should merge onto existing cells without clearing them", () => {
    const grid = createEmptyGrid(5, 5);
    grid[4][4] = 1;

    const next = placePattern(grid, blinker, 2, 2);

    expect(next[4][4]).toBe(1);
    expect(countAlive(next)).toBe(4);
  });

  it("should centre the pattern on the given coordinate", () => {
    const grid = createEmptyGrid(7, 7);
    const next = placePattern(grid, blinker, 3, 3);

    // width 3 -> left = 3 - 1 = 2, so cells land on row 3, cols 2..4.
    expect(next[3][2]).toBe(1);
    expect(next[3][3]).toBe(1);
    expect(next[3][4]).toBe(1);
  });

  it("should drop out-of-bounds cells on a finite grid", () => {
    const grid = createEmptyGrid(3, 3);
    const next = placePattern(grid, blinker, 0, 0, "finite");

    // Only the cells that land inside the grid survive.
    expect(countAlive(next)).toBe(2);
  });

  it("should wrap out-of-bounds cells on a toroidal grid", () => {
    const grid = createEmptyGrid(3, 3);
    const next = placePattern(grid, blinker, 0, 0, "wrap");

    expect(countAlive(next)).toBe(3);
  });

  it("should not mutate the original grid", () => {
    const grid = createEmptyGrid(4, 4);
    placePattern(grid, blinker, 1, 1);

    expect(countAlive(grid)).toBe(0);
  });

  it("should return an unchanged grid when the grid is empty", () => {
    expect(placePattern([], blinker, 0, 0)).toEqual([]);
  });
});
