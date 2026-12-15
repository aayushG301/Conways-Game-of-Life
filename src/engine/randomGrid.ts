const randomGrid = (
  rows: number,
  cols: number,
): number[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () =>
      Math.random() < 0.3 ? 1 : 0,
    ),
  );
};

export default randomGrid;