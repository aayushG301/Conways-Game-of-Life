/**
 * Conway's four rules, collapsed into one predicate.
 * - Live cell with 2 or 3 neighbours survives.
 * - Dead cell with exactly 3 neighbours is born.
 * - Every other cell is (or stays) dead.
 */
const applyRules = (isAlive: boolean, neighbours: number): boolean => {
  if (isAlive) {
    return neighbours === 2 || neighbours === 3;
  }
  return neighbours === 3;
};

export default applyRules;
