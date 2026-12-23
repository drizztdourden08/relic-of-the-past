/* @layer shared-hud @kind logic */
const withPrefix = <T>(values: Readonly<Record<string, T>>, prefix: string): Record<string, T> => (
  Object.fromEntries(Object.entries(values).map(([name, value]) => [`${prefix}${name}`, value]))
);

export { withPrefix };
