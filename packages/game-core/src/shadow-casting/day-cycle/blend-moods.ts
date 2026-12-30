/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';

const between = (from: number, to: number, share: number): number => from + (to - from) * share;

const blendColor = (from: string, to: string, share: number): string => {
  const one = parseInt(from.slice(1), 16), other = parseInt(to.slice(1), 16);
  const mixed = [16, 8, 0].map((shift) => Math.round(between((one >> shift) & 255, (other >> shift) & 255, share)));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
};

const blendValue = (from: unknown, to: unknown, share: number): unknown => {
  if (typeof from === 'number' && typeof to === 'number') return between(from, to, share);
  return typeof from === 'string' && typeof to === 'string' ? blendColor(from, to, share) : from;
};

const blendParts = <T extends object>(from: T, to: T, share: number): T => {
  const other = new Map<string, unknown>(Object.entries(to));
  const mixed: Record<string, unknown> = {};
  for (const [name, value] of new Map<string, unknown>(Object.entries(from))) mixed[name] = blendValue(value, other.get(name), share);
  return { ...from, ...mixed };
};

const blendMoods = (from: ShadowMood, to: ShadowMood, share: number): ShadowMood => ({
  id: from.id, name: from.name, lamps: between(from.lamps, to.lamps, share),
  sun: blendParts(from.sun, to.sun, share), colors: blendParts(from.colors, to.colors, share), air: blendParts(from.air, to.air, share),
});

export { blendMoods };
