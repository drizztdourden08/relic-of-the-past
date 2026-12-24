/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type {
  HudAlignSelf, HudAnimatableProperty, HudBorderSides, HudBorderStyle, HudButtonState, HudButtonVerb, HudShapeKind,
  HudTextAlign, HudTextPad, HudTintMode, HudTransitionProperty,
} from '@rotp/hud';

type Names<Value extends string> = Readonly<Record<Value, MessageKey>>;

const PROPERTY_NAMES: Names<HudAnimatableProperty | HudTransitionProperty> = {
  scale: 'hud-editor:size-box-section.label.scale',
  opacity: 'hud-editor:appearance-section.label.opacity',
  x: 'hud-editor:property.x',
  y: 'hud-editor:property.y',
  rotate: 'hud-editor:property.rotate',
  tint: 'hud-editor:property.tint',
  width: 'hud-editor:sprite-box.width',
  height: 'hud-editor:sprite-box.height',
  size: 'hud-editor:property.size',
  position: 'hud-editor:property.position',
  color: 'hud-editor:border-group.label.colour',
};

const SIDE_NAMES: Names<keyof HudBorderSides> = {
  top: 'hud:schema.anchor.top',
  right: 'hud:schema.side.right',
  bottom: 'hud:schema.anchor.bottom',
  left: 'hud:schema.side.left',
};

const CORNER_NAMES: Names<'TL' | 'TR' | 'BR' | 'BL'> = {
  TL: 'hud-editor:corner.top-left',
  TR: 'hud-editor:corner.top-right',
  BR: 'hud-editor:corner.bottom-right',
  BL: 'hud-editor:corner.bottom-left',
};

const BORDER_STYLE_NAMES: Names<HudBorderStyle> = {
  solid: 'hud-editor:border-style.solid',
  dashed: 'hud-editor:border-style.dashed',
  dotted: 'hud-editor:border-style.dotted',
};

const TINT_MODE_NAMES: Names<HudTintMode> = {
  multiply: 'hud-editor:tint.multiply',
  replace: 'hud-editor:tint.replace',
};

const TEXT_ALIGN_NAMES: Names<HudTextAlign> = {
  start: 'hud-editor:align.start',
  center: 'hud-editor:align.center',
  end: 'hud-editor:align.end',
};

const ALIGN_SELF_NAMES: Names<HudAlignSelf> = {
  ...TEXT_ALIGN_NAMES,
  stretch: 'hud-editor:align.stretch',
};

const PAD_NAMES: Names<HudTextPad> = {
  none: 'hud-editor:field.none',
  zero: 'hud-editor:pad.zero',
  space: 'hud-editor:pad.space',
};

const VERB_NAMES: Names<HudButtonVerb> = {
  up: 'hud:schema.side.up',
  down: 'hud:schema.side.down',
  left: 'hud:schema.side.left',
  right: 'hud:schema.side.right',
  pause: 'hud-editor:button-verb.pause',
  map: 'hud-editor:button-verb.map',
};

const BUTTON_STATE_NAMES: Names<HudButtonState> = {
  idle: 'hud-editor:button-state.idle',
  pressed: 'hud-editor:button-state.pressed',
  held: 'hud-editor:button-state.held',
  unassigned: 'hud-editor:button-state.unassigned',
};

const LIMIT_NAMES: Names<'min' | 'max'> = {
  min: 'hud-editor:limit.min',
  max: 'hud-editor:limit.max',
};

const PIE_VARIANT_NAMES: Names<'pixel' | 'smooth'> = {
  pixel: 'hud-editor:countdown.pie.pixel',
  smooth: 'hud-editor:countdown.pie.smooth',
};

const GRADIENT_NAMES: Names<'linear' | 'radial'> = {
  linear: 'hud-editing:summary.linear',
  radial: 'hud-editing:summary.radial',
};

const SHAPE_NAMES: Names<HudShapeKind> = {
  heart: 'hud-editor:shape.heart',
  'magic-bar': 'hud-editor:shape.magic-bar',
};

export {
  ALIGN_SELF_NAMES, BORDER_STYLE_NAMES, BUTTON_STATE_NAMES, CORNER_NAMES, GRADIENT_NAMES, LIMIT_NAMES, PAD_NAMES,
  PIE_VARIANT_NAMES, PROPERTY_NAMES, SHAPE_NAMES, SIDE_NAMES, TEXT_ALIGN_NAMES, TINT_MODE_NAMES, VERB_NAMES,
};
