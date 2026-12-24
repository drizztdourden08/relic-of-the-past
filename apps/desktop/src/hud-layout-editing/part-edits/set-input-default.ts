/* @layer renderer-components @kind logic */
import { editPart } from './edit-part';
import { mapGiven } from './map-given';
import { partOf } from './part-of';
import { withInputs } from './with-inputs';
import type { HudInputValue } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const setInputDefault = (
  { part: name, input }: InputRef, value: HudInputValue | undefined,
): LayoutChange => (layout) => {
  const old = partOf(layout.parts, name)?.inputs?.[input];
  if (!old) return layout;
  const next = value === undefined ? { kind: old.kind } : { kind: old.kind, default: value };
  const edited = editPart(name, (part) => withInputs(part, { ...part.inputs, [input]: next }))(layout);
  const { default: before } = old;
  if (value !== undefined || before === undefined) return edited;
  return mapGiven(edited, name, (given) => ({ [input]: before, ...given }));
};

export { setInputDefault };
