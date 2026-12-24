/* @layer renderer-components @kind logic */
import { editPart } from './edit-part';
import { fitsKind } from './fits-kind';
import { mapGiven } from './map-given';
import { partOf } from './part-of';
import { starterInput } from './starter-input';
import { withInputs } from './with-inputs';
import type { HudInputKind, HudPartInput } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const kindOf = (kind: HudInputKind, { default: value }: HudPartInput): HudPartInput => {
  if (value === undefined) return { kind };
  return { kind, default: fitsKind(kind, value) ? value : starterInput(kind) };
};

const setInputKind = ({ part: name, input }: InputRef, kind: HudInputKind): LayoutChange => (layout) => {
  const old = partOf(layout.parts, name)?.inputs?.[input];
  if (!old || old.kind === kind) return layout;
  const next = kindOf(kind, old);
  const edited = editPart(name, (part) => withInputs(part, { ...part.inputs, [input]: next }))(layout);
  return mapGiven(edited, name, ({ [input]: own, ...given }) => {
    if (own === undefined) return given;
    if (fitsKind(kind, own)) return { ...given, [input]: own };
    return next.default === undefined ? { ...given, [input]: starterInput(kind) } : given;
  });
};

export { setInputKind };
