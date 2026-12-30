/* @layer shared-hud @kind data */
import { MAP_VARIABLES } from './map-variables-table.constants';
import { OWNED_VARIABLES } from './owned-variables-table.constants';
import { SLOT_VARIABLES } from './slot-variables-table.constants';
import type { HudCountdownSource, HudVariableDef } from './variables.type';

const HUD_VARIABLES: readonly HudVariableDef[] = [
  { name: 'life_current', note: { key: 'hud:variable.life-current.note' } },
  { name: 'life_max', note: { key: 'hud:variable.life-max.note' } },
  { name: 'magic_current', note: { key: 'hud:variable.magic-current.note' } },
  { name: 'magic_max', note: { key: 'hud:variable.magic-max.note' } },
  { name: 'half_magic', note: { key: 'hud:variable.half-magic.note' } },
  { name: 'armor', note: { key: 'hud:variable.armor.note' } },
  { name: 'armor_percent', note: { key: 'hud:variable.armor-percent.note' } },
  { name: 'arrow_current', note: { key: 'hud:variable.arrow-current.note' } },
  { name: 'arrow_max', note: { key: 'hud:variable.arrow-max.note' } },
  { name: 'bomb_current', note: { key: 'hud:variable.bomb-current.note' } },
  { name: 'bomb_max', note: { key: 'hud:variable.bomb-max.note' } },
  { name: 'key_current', note: { key: 'hud:variable.key-current.note' } },
  { name: 'rupee_current', note: { key: 'hud:variable.rupee-current.note' } },
  { name: 'rupee_max', note: { key: 'hud:variable.rupee-max.note' } },
  { name: 'goal_have', note: { key: 'hud:variable.goal-have.note' } },
  { name: 'goal_need', note: { key: 'hud:variable.goal-need.note' } },
  { name: 'silver_arrows', note: { key: 'hud:variable.silver-arrows.note' } },
  { name: 'wallet_upgrades', note: { key: 'hud:variable.wallet-upgrades.note' } },
  { name: 'holding', note: { key: 'hud:variable.holding.note' } },
  { name: 'slot_count', note: { key: 'hud:variable.slot-count.note' } },
  { name: 'pressed_slot', note: { key: 'hud:variable.pressed-slot.note' } },
  { name: 'dpad_held', note: { key: 'hud:variable.dpad-held.note' } },
  { name: 'countdown_active', note: { key: 'hud:variable.countdown-active.note' } },
  { name: 'countdown_seconds', note: { key: 'hud:variable.countdown-seconds.note' } },
  { name: 'countdown_frames', note: { key: 'hud:variable.countdown-frames.note' } },
  { name: 'notice_kind', note: { key: 'hud:variable.notice-kind.note' } },
  { name: 'notice_tone', note: { key: 'hud:variable.notice-tone.note' } },
  { name: 'notice_has_detail', note: { key: 'hud:variable.notice-has-detail.note' } },
  { name: 'notice_has_picture', note: { key: 'hud:variable.notice-has-picture.note' } },
  { name: 'streamer', note: { key: 'hud:variable.streamer.note' } },
  { name: 'button_size', note: { key: 'hud:variable.button-size.note' } },
  { name: 'day_clock', note: { key: 'hud:variable.day-clock.note' } },
  { name: 'day_hour', note: { key: 'hud:variable.day-hour.note' } },
  ...MAP_VARIABLES,
  ...OWNED_VARIABLES,
  ...SLOT_VARIABLES,
];

const HUD_SCOPE_EXTRAS = ['index', 'count', 'item'] as const;

const IDLE_COUNTDOWN: HudCountdownSource = { active: false, seconds: 0, frames: 0 };

const FULL_MAGIC = 128;

const USUAL_BUTTON_SIZE = 100;

export { FULL_MAGIC, HUD_SCOPE_EXTRAS, HUD_VARIABLES, IDLE_COUNTDOWN, USUAL_BUTTON_SIZE };
