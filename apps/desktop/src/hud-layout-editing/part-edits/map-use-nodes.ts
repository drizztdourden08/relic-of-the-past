/* @layer renderer-components @kind logic */
import { isBag } from '../field-values';
import { isHudNode } from '../node-edits';
import { isPartUse } from './is-part-use';
import type { PartUseNode } from './part-edits.type';

const mapUseNodes = <T>(value: T, name: string, change: (use: PartUseNode) => PartUseNode): T => {
  if (Array.isArray(value)) return value.map((one: unknown) => mapUseNodes(one, name, change)) as T;
  if (!isBag(value)) return value;
  const mapped: unknown = Object.fromEntries(
    Object.entries(value).map(([key, one]) => [key, mapUseNodes(one, name, change)]),
  );
  const isWanted = isHudNode(mapped) && isPartUse(mapped) && mapped.element.name === name;
  return (isWanted ? change(mapped) : mapped) as T;
};

export { mapUseNodes };
