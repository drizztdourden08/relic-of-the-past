/* @layer renderer-components @kind logic */
import { HUD_PRESSES } from '@rotp/hud';
import { PIE_VARIANT_NAMES, VERB_NAMES, nameOf } from '../value-names';
import { nodeKind } from './node-kind';
import { pictureName } from './picture-name';
import { shortValue } from './short-value';
import { typeName } from './type-name';
import type { HudElementSpec, HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';
import type { SpecOf } from '../element-spec.type';

const glyphLabel = (spec: SpecOf<'glyph'>, t: Translate): string => {
  if (spec.slot !== undefined) return t('hud-editing:label.glyph-slot', { slot: shortValue(spec.slot) });
  if (spec.position) return t('hud-editing:label.glyph', { position: spec.position });
  const press = HUD_PRESSES.find(({ value }) => value === spec.press);
  return press ? t('hud-editing:label.glyph', { position: t(press.label.key) }) : t('hud-editing:label.glyph-entry');
};

const buttonLabel = (spec: SpecOf<'button'>, t: Translate): string =>
  (spec.bind.kind === 'slot'
    ? t('hud-editing:label.button-slot', { slot: spec.bind.index })
    : t('hud-editing:label.button-verb', { verb: t(VERB_NAMES[spec.bind.verb]) }));

const countdownLabel = (spec: SpecOf<'countdown'>, t: Translate): string =>
  (spec.variant && spec.variant !== 'setting'
    ? t('hud-editing:label.countdown-variant', { variant: nameOf(spec.variant, PIE_VARIANT_NAMES, t) })
    : t('hud-editing:node.countdown'));

const elementLabel = (spec: HudElementSpec, t: Translate): string => {
  if (spec.type === 'glyph') return glyphLabel(spec, t);
  if (spec.type === 'slot') return t('hud-editing:label.slot', { index: shortValue(spec.index) });
  if (spec.type === 'sprite') return t('hud-editing:label.sprite', { file: pictureName(spec.file) });
  if (spec.type === 'button') return buttonLabel(spec, t);
  if (spec.type === 'countdown') return countdownLabel(spec, t);
  return spec.type === 'part' ? spec.name : typeName(t, spec.type);
};

const labelOf = (node: HudNode, t: Translate): string =>
  (node.kind === 'container' ? typeName(t, nodeKind(node)) : elementLabel(node.element, t));

export { labelOf };
