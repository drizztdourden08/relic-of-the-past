/* @layer shared-storage @kind constants */
import type { SpriteRefusalReason } from './sprite-check.type';

const SPRITE_REFUSAL_TEXT: Record<SpriteRefusalReason, string> = {
  'unknown-target': 'This version of the app does not know the sprite this pack replaces, so it is left as the game draws it.',
  'repeated-target': 'The pack replaces this sprite twice. Only the first one is used.',
  'unknown-cell': 'The pack draws a part this sprite does not have. A pack cannot add parts to a sprite.',
  'unknown-palette': 'The pack recolours a palette this sprite does not have.',
  'wrong-size': 'The picture of this sprite is not the size its parts need.',
  'bad-picture': 'The picture of this sprite is broken or is not a plain PNG file.',
  'too-many-colours': 'The picture uses a colour that is not in its palette. A part holds 15 colours and clear.',
  'no-palette': 'The palette this sprite is drawn with could not be read.',
  'missing-pose': 'The pack redraws this sprite but leaves a pose as the game draws it.',
};

export { SPRITE_REFUSAL_TEXT };
