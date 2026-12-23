/* @layer renderer-hud @kind logic */
type Palette = Readonly<Record<string, string>>;

const named = (value: string, palette: Palette): string =>
  (value.startsWith('$') ? palette[value.slice(1)] ?? value : value);

const recolour = <T>(value: T, palette: Palette | undefined): T => {
  if (!palette || value === null || value === undefined) return value;
  if (typeof value === 'string') return named(value, palette) as T;
  if (Array.isArray(value)) return value.map((item: unknown) => recolour(item, palette)) as T;
  if (typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, recolour(item as unknown, palette)])) as T;
};

export { recolour };
