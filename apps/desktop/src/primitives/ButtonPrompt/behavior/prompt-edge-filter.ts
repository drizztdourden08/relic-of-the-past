/* @layer renderer-hud @kind logic */
const promptEdgeFilter = (height: number, stroke: string): string => {
  const edge = Math.max(1, Math.round(height / 12));
  return [[edge, 0], [-edge, 0], [0, edge], [0, -edge]]
    .map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${stroke})`).join(' ');
};

export { promptEdgeFilter };
