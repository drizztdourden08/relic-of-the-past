/* @layer renderer-components @kind logic */
import { isBag } from '../field-values';
import type { HudPartSpec } from '@rotp/hud';

const isUseOf = (bag: object, name: string): bag is HudPartSpec =>
  Reflect.get(bag, 'type') === 'part' && Reflect.get(bag, 'name') === name;

const mapUses = <T>(value: T, name: string, change: (use: HudPartSpec) => HudPartSpec): T => {
  if (Array.isArray(value)) return value.map((one: unknown) => mapUses(one, name, change)) as T;
  if (!isBag(value)) return value;
  const mapped = Object.fromEntries(Object.entries(value).map(([key, one]) => [key, mapUses(one, name, change)]));
  return (isUseOf(mapped, name) ? change(mapped) : mapped) as T;
};

export { mapUses };
