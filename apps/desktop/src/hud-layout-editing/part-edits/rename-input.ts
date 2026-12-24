/* @layer renderer-components @kind logic */
import { ANY_INPUT } from '@rotp/hud';
import { isBag } from '../field-values';
import { editPart } from './edit-part';
import { mapGiven } from './map-given';
import { INPUT_MARK } from './part-edits.constants';
import { partOf } from './part-of';
import { renamedKey } from './renamed-key';
import { withInputs } from './with-inputs';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const remark = <T>(value: T, from: string, to: string): T => {
  if (typeof value === 'string') {
    return value.replace(ANY_INPUT, (mark, name) => (name === from ? `${INPUT_MARK}${to}` : mark)) as T;
  }
  if (Array.isArray(value)) return value.map((one: unknown) => remark(one, from, to)) as T;
  if (!isBag(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([key, one]) => [key, remark(one, from, to)])) as T;
};

const renameInput = ({ part: name, input }: InputRef, to: string): LayoutChange => (layout) => {
  const inputs = partOf(layout.parts, name)?.inputs ?? {};
  if (!Object.hasOwn(inputs, input) || Object.hasOwn(inputs, to)) return layout;
  const edited = editPart(name, (part) => withInputs(
    { ...part, node: remark(part.node, input, to) }, renamedKey(inputs, input, to),
  ))(layout);
  return mapGiven(edited, name, (given) => renamedKey(given, input, to));
};

export { renameInput };
