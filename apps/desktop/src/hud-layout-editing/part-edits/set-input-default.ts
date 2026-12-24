/* @layer renderer-components @kind logic */
import { editPart } from './edit-part';
import { mapUseNodes } from './map-use-nodes';
import { partOf } from './part-of';
import { standardAt } from './standard-at';
import { withInputs } from './with-inputs';
import type { HudInputValue } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const setInputDefault = (
  { part: name, input }: InputRef, value: HudInputValue | undefined,
): LayoutChange => (layout) => {
  const part = partOf(layout.parts, name);
  const old = part?.inputs?.[input];
  if (!part || !old) return layout;
  const next = value === undefined ? { kind: old.kind } : { kind: old.kind, default: value };
  const edited = editPart(name, (current) => withInputs(current, { ...current.inputs, [input]: next }))(layout);
  if (value !== undefined || old.default === undefined) return edited;
  return mapUseNodes(edited, name, (use) => {
    const { id, element } = use;
    const before = standardAt(part, old, id);
    return before === undefined ? use : { ...use, element: { ...element, with: { [input]: before, ...element.with } } };
  });
};

export { setInputDefault };
