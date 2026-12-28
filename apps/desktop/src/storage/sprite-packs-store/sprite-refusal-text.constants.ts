/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SpriteRefusalReason } from '@rotp/packs';

const SPRITE_REFUSAL_TEXT: Record<SpriteRefusalReason, (detail: string) => Message> = {
  'unknown-target': () => msg('sprite-packs:refusal.unknown-target'),
  'repeated-target': () => msg('sprite-packs:refusal.repeated-target'),
  'unknown-cell': (detail) => msg('sprite-packs:refusal.unknown-cell', { detail }),
  'unknown-palette': (detail) => msg('sprite-packs:refusal.unknown-palette', { detail }),
  'wrong-size': (detail) => msg('sprite-packs:refusal.wrong-size', { detail }),
  'bad-picture': () => msg('sprite-packs:refusal.bad-picture'),
  'too-many-colours': () => msg('sprite-packs:refusal.too-many-colours'),
  'no-palette': (detail) => msg('sprite-packs:refusal.no-palette', { detail }),
  'missing-pose': (detail) => msg('sprite-packs:refusal.missing-pose', { detail }),
};

export { SPRITE_REFUSAL_TEXT };
