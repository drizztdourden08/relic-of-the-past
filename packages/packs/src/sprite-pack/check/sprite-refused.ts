/* @layer shared-storage @kind logic */
import type { SpriteRefusal, SpriteRefusalReason } from './sprite-check.type';
import { SPRITE_REFUSAL_TEXT } from './sprite-refusal.constants';

class SpriteRefused extends Error {
  readonly reason: SpriteRefusalReason;
  readonly detail: string;

  constructor(reason: SpriteRefusalReason, detail = '') {
    const text = SPRITE_REFUSAL_TEXT[reason];
    super(detail === '' ? text : `${text} (${detail})`);
    this.name = 'SpriteRefused';
    this.reason = reason;
    this.detail = detail;
  }

  refusalOf(packId: string, target: string): SpriteRefusal {
    return { packId, target, reason: this.reason, detail: this.detail, text: this.message };
  }
}

export { SpriteRefused };
