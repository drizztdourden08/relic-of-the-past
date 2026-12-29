/* @layer shared-hud @kind logic */
import { armorPercent } from '../armor-percent';
import { NOTHING_OWNED } from './owned-variables-table.constants';
import { NOTHING_ON_SLOTS } from './slot-variables-table.constants';
import { FULL_MAGIC, IDLE_COUNTDOWN } from './variables-table.constants';
import type { HudCountdownSource, HudVitalsSource } from './variables.type';

const hudDataScope = (
  vitals: HudVitalsSource, slotCount: number, countdown: HudCountdownSource = IDLE_COUNTDOWN, streamer = false,
): Record<string, number> => ({
  life_current: vitals.healthCurrent,
  life_max: vitals.healthCapacity,
  magic_current: vitals.magic,
  magic_max: FULL_MAGIC,
  half_magic: vitals.halfMagic ? 1 : 0,
  armor: vitals.armor,
  armor_percent: armorPercent(vitals.armor, vitals.extraArmorPct),
  arrow_current: vitals.arrows,
  arrow_max: vitals.maxArrows,
  bomb_current: vitals.bombs,
  bomb_max: vitals.maxBombs,
  key_current: vitals.keys,
  rupee_current: vitals.rupees,
  rupee_max: vitals.maxRupees,
  wallet_upgrades: vitals.walletUpgrades ? 1 : 0,
  silver_arrows: vitals.hasSilverArrows ? 1 : 0,
  holding: vitals.holding ? 1 : 0,
  slot_count: slotCount,
  pressed_slot: 0,
  countdown_active: countdown.active ? 1 : 0,
  countdown_seconds: countdown.active ? countdown.seconds : 0,
  countdown_frames: countdown.active ? countdown.frames : 0,
  notice_kind: 0,
  notice_tone: 0,
  notice_has_detail: 0,
  notice_has_picture: 0,
  streamer: streamer ? 1 : 0,
  ...NOTHING_OWNED,
  ...NOTHING_ON_SLOTS,
});

export { hudDataScope };
