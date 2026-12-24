/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import { isPartUse } from './is-part-use';
import { ownEntry } from './own-entry';
import { INTO_PART } from './validate-parts.constants';
import type { PartTable, Place } from './validate-parts.type';

const intoPart = ({ value, path, scope }: Place, parts: PartTable): Place | null => {
  if (!isPartUse(value)) return null;
  const name = String(value.element.name);
  const part = ownEntry(parts, name);
  if (!part) return null;
  const given = isRecord(value.element.with) ? value.element.with : {};
  return { value: part.node, path: `${path}${INTO_PART}${name}`, scope: { name, part, given, path, outer: scope } };
};

export { intoPart };
