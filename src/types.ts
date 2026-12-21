/** A single cell: 0 = dead, 1 = alive. */
export type Cell = 0 | 1;

/** The grid of cells, indexed as `grid[row][col]`. */
export type Grid = Cell[][];

/** How cells outside the grid edges are treated. */
export type BoundaryMode = "finite" | "wrap";

/** Shared mutable state used by the renderer, click handler and simulation. */
export interface GridState {
  grid: Grid;
  /** Number of generations computed since the last reset. */
  generation: number;
  boundary: BoundaryMode;
}

/** A named preset, stored as [row, col] offsets of its live cells. */
export interface Pattern {
  id: string;
  name: string;
  cells: ReadonlyArray<readonly [number, number]>;
}
