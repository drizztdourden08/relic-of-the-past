/* @layer shared-hud @kind constants */
import { ISSUE } from './issue-texts';
import { checkKeys } from './validate-box';
import { glyphSpec, slotSpec, spriteSpec } from './validate-art-nodes';
import { controlsSpec, repeatSpec, switchSpec } from './validate-dynamic-node';
import { shapeSpec } from './validate-shape-node';
import { countdownSpec } from './validate-countdown-node';
import { buttonSpec } from './validate-button-node';
import { menuPartSpec } from './validate-menu-part';
import { textSpec } from './validate-text-node';
import type { HudElementType } from '../schema';
import type { NodeSpecReader } from './validate-node.type';

const SPEC_READERS: Readonly<Record<HudElementType, NodeSpecReader>> = {
  spacer: (value, path, { issues }) => { checkKeys(value, ['type'], path, issues); return { type: 'spacer' }; },
  glyph: glyphSpec,
  slot: slotSpec,
  sprite: spriteSpec,
  text: textSpec,
  button: (value, path, { issues }) => buttonSpec(value, path, issues),
  shape: shapeSpec,
  countdown: (value, path, { issues }) => countdownSpec(value, path, issues),
  repeat: repeatSpec,
  switch: switchSpec,
  page: menuPartSpec('page'),
  link: menuPartSpec('link'),
  bar: menuPartSpec('bar'),
  hero: menuPartSpec('hero'),
  snapshot: menuPartSpec('snapshot'),
  controller: menuPartSpec('controller'),
  controls: controlsSpec,
  rupee: menuPartSpec('rupee'),
  map: menuPartSpec('map'),
  'map-sign': menuPartSpec('map-sign'),
  clock: menuPartSpec('clock'),
  part: (_, path, { issues }) => { issues.push({ path, message: ISSUE.partOutside() }); return null; },
};

export { SPEC_READERS };
