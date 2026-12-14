import { describe, it, expect } from "vitest";
import applyRules from "../engine/rules";

describe("applyRules", () => {
  describe("Live cells", () => {
    it("should die with fewer than two neighbours", () => {
      expect(applyRules(true, 0)).toBe(false);
      expect(applyRules(true, 1)).toBe(false);
    });

    it("should survive with two or three neighbours", () => {
      expect(applyRules(true, 2)).toBe(true);
      expect(applyRules(true, 3)).toBe(true);
    });

    it("should die with more than three neighbours", () => {
      for (let n = 4; n <= 8; n++) {
        expect(applyRules(true, n)).toBe(false);
      }
    });
  });

  describe("Dead cells", () => {
    it("should become alive with exactly three neighbours", () => {
      expect(applyRules(false, 3)).toBe(true);
    });

    it("should remain dead with any other neighbour count", () => {
      for (let n = 0; n <= 8; n++) {
        if (n !== 3) {
          expect(applyRules(false, n)).toBe(false);
        }
      }
    });
  });
});
