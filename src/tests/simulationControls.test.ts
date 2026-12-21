import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import createSimulationController from "../controls/simulationControls";
import type { GridState } from "../types";

const makeBlinkerState = (): GridState => ({
  grid: [
    [0, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  generation: 0,
  boundary: "finite",
});

describe("createSimulationController", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts paused and advances generations on start", () => {
    const state = makeBlinkerState();
    const onChange = vi.fn();
    const controller = createSimulationController(state, 200, onChange);

    expect(controller.isRunning()).toBe(false);

    controller.start();
    expect(controller.isRunning()).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(600);
    expect(state.generation).toBe(3);
    expect(onChange).toHaveBeenCalledTimes(4);

    controller.pause();
    expect(controller.isRunning()).toBe(false);
    vi.advanceTimersByTime(400);
    expect(state.generation).toBe(3);
  });

  it("does not create duplicate timers when start is called multiple times", () => {
    const state = makeBlinkerState();
    const controller = createSimulationController(state, 100, vi.fn());

    controller.start();
    controller.start();
    vi.advanceTimersByTime(300);

    expect(state.generation).toBe(3);
    controller.destroy();
  });

  it("steps exactly one generation when paused and is a no-op while running", () => {
    const state = makeBlinkerState();
    const controller = createSimulationController(state, 100, vi.fn());

    controller.step();
    expect(state.generation).toBe(1);
    expect(state.grid).toEqual([
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ]);

    controller.start();
    controller.step();
    expect(state.generation).toBe(1);
    controller.destroy();
  });

  it("updates speed while running without duplicating timers or resetting the grid", () => {
    const state = makeBlinkerState();
    const controller = createSimulationController(state, 500, vi.fn());

    controller.start();
    vi.advanceTimersByTime(500);
    expect(state.generation).toBe(1);

    controller.setSpeed(100);
    vi.advanceTimersByTime(300);
    expect(state.generation).toBe(4);
    expect(controller.isRunning()).toBe(true);

    controller.destroy();
  });

  it("clears the timer on destroy", () => {
    const state = makeBlinkerState();
    const controller = createSimulationController(state, 100, vi.fn());

    controller.start();
    controller.destroy();

    expect(controller.isRunning()).toBe(false);
    vi.advanceTimersByTime(500);
    expect(state.generation).toBe(0);
  });
});
