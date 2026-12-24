/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';
import { fillPart } from './fill-part';
import { ownIds } from './own-ids';
import { MAX_PART_DEPTH } from './with-parts.constants';
import type { Fields, PartPass, PartUse } from './with-parts.type';

const isUse = (value: Fields): value is PartUse => (
  value.kind === 'element' && isRecord(value.element) && value.element.type === 'part'
);

const treeOf = ({ element, id }: PartUse, { parts, open, budget }: PartPass): Fields | null => {
  const { name } = element;
  const part = Object.hasOwn(parts, name) ? parts[name] : undefined;
  if (!part || open.includes(name) || open.length >= MAX_PART_DEPTH || budget.uses <= 0) return null;
  const tree = fillPart(part, element.with, (filled) => {
    budget.uses -= 1;
    const placed = placeParts(filled, { parts, budget, open: [...open, name] });
    return isRecord(placed) ? ownIds(placed, id) : null;
  });
  return isRecord(tree) ? tree : null;
};

const placeUse = (use: PartUse, pass: PartPass): Fields => {
  const { kind, element, ...own } = use;
  const tree = treeOf(use, pass) ?? { kind, element: { type: 'spacer' } };
  return { ...tree, ...own };
};

const placeParts = (value: unknown, pass: PartPass): unknown => {
  if (Array.isArray(value)) return value.map((one) => placeParts(one, pass));
  if (!isRecord(value)) return value;
  if (isUse(value)) return placeUse(value, pass);
  return Object.fromEntries(Object.entries(value).map(([field, one]) => [field, placeParts(one, pass)]));
};

export { placeParts };
