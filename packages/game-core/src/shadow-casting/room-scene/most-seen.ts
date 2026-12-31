/* @layer bridge-wasm @kind logic */
const mostSeen = (colors: readonly string[]): string | undefined => {
  const counts = new Map<string, number>();
  for (const color of colors) counts.set(color, (counts.get(color) ?? 0) + 1);
  return [...counts].sort(([, one], [, other]) => other - one)[0]?.[0];
};

export { mostSeen };
