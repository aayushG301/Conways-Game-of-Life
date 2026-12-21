import nextGeneration from "../engine/simulation";
import type { GridState } from "../types";

export interface SimulationController {
  /** True while an interval is scheduled. */
  isRunning(): boolean;
  /** Starts ticking if not already running. */
  start(): void;
  /** Stops ticking if running. */
  pause(): void;
  /** Changes the interval, preserving the grid; restarts a running timer. */
  setSpeed(intervalMs: number): void;
  /** Advances exactly one generation. No-op while running. */
  step(): void;
  /** Clears any pending timer. */
  destroy(): void;
}

/**
 * Owns the single simulation timer. At most one interval can ever be scheduled,
 * and every mutation of `state` is announced through `onChange` so the UI can
 * redraw and refresh its counters from one place.
 */
const createSimulationController = (
  state: GridState,
  intervalMs: number,
  onChange: () => void,
): SimulationController => {
  let timer: ReturnType<typeof setInterval> | null = null;
  let interval = intervalMs;

  const clearTimer = (): void => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };

  const advance = (): void => {
    state.grid = nextGeneration(state.grid, state.boundary);
    state.generation += 1;
    onChange();
  };

  const start = (): void => {
    if (timer !== null) return;
    timer = setInterval(advance, interval);
    onChange();
  };

  return {
    isRunning: () => timer !== null,

    start,

    pause: () => {
      if (timer === null) return;
      clearTimer();
      onChange();
    },

    setSpeed: (nextInterval: number) => {
      interval = nextInterval;
      if (timer === null) return;
      clearTimer();
      timer = setInterval(advance, interval);
    },

    step: () => {
      if (timer !== null) return;
      advance();
    },

    destroy: clearTimer,
  };
};

export default createSimulationController;
