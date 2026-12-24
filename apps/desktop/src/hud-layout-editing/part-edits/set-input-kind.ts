/* @layer renderer-components @kind logic */
import { editPart } from './edit-part';
import { fitsKind } from './fits-kind';
import { mapGiven } from './map-given';
import { namesElement } from './names-element';
import { partOf } from './part-of';
import { starterInput } from './starter-input';
import { starterStandard } from './starter-standard';
import { wholeMark } from './whole-mark';
import { withInputs } from './with-inputs';
import type { HudInputKind, HudInputValue, HudLayout, HudPartInput } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const canKeep = (layout: HudLayout, kind: HudInputKind, value: HudInputValue): boolean => {
  if (!fitsKind(kind, value)) return false;
  return kind !== 'element' || value === null || wholeMark(value) !== null || namesElement(layout, value);
};

const setInputKind = ({ part: name, input }: InputRef, kind: HudInputKind): LayoutChange => (layout) => {
  const part = partOf(layout.parts, name);
  const old = part?.inputs?.[input];
  if (!part || !old || old.kind === kind) return layout;
  const { default: standard } = old;
  const kept = standard === undefined || canKeep(layout, kind, standard) ? standard : starterStandard(kind, part);
  const next: HudPartInput = kept === undefined ? { kind } : { kind, default: kept };
  const edited = editPart(name, (current) => withInputs(current, { ...current.inputs, [input]: next }))(layout);
  return mapGiven(edited, name, ({ [input]: own, ...given }) => {
    if (own === undefined) return given;
    if (canKeep(layout, kind, own)) return { ...given, [input]: own };
    return next.default === undefined ? { ...given, [input]: starterInput(kind) } : given;
  });
};

export { setInputKind };
