/* @layer renderer-components @kind logic */
import { isBag } from '../field-values';
import { NAME_MARK } from '../palette';
import type { HudLayout } from '@rotp/hud';

interface UsedNames { parts: Set<string>; colors: Set<string> }

const collect = (value: unknown, known: HudLayout['parts'], used: UsedNames): void => {
  if (typeof value === 'string') {
    if (value.startsWith(NAME_MARK)) used.colors.add(value.slice(NAME_MARK.length));
    return;
  }
  if (typeof value !== 'object' || value === null) return;
  if (isBag(value) && value.type === 'part' && typeof value.name === 'string' && !used.parts.has(value.name)) {
    used.parts.add(value.name);
    collect(known?.[value.name], known, used);
  }
  Object.values(value).forEach((inner) => collect(inner, known, used));
};

const namesUsedBy = (value: unknown, known: HudLayout['parts']): UsedNames => {
  const used: UsedNames = { parts: new Set(), colors: new Set() };
  collect(value, known, used);
  return used;
};

export { namesUsedBy };
