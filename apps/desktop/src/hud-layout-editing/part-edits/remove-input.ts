/* @layer renderer-components @kind logic */
import { fillInputs } from '@rotp/hud';
import { editPart } from './edit-part';
import { isInputBound } from './is-input-bound';
import { mapGiven } from './map-given';
import { partOf } from './part-of';
import { withInputs } from './with-inputs';
import type { HudPartTree } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const removeInput = ({ part: name, input }: InputRef): LayoutChange => (layout) => {
  const part = partOf(layout.parts, name);
  if (!part || isInputBound(part, input)) return layout;
  const { [input]: gone, ...kept } = part.inputs ?? {};
  const given = new Map(gone?.default === undefined ? [] : [[input, gone.default]]);
  const edited = editPart(name, () => withInputs({ node: fillInputs(part.node, given) as HudPartTree }, kept))(layout);
  return mapGiven(edited, name, ({ [input]: _gone, ...rest }) => rest);
};

export { removeInput };
