/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { cheatCategoryAllowed, readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { UNTOUCHABLE, KILL_ROUND_FRAMES, KILL_ROUNDS, NO_COMBAT_CHEATS } from './hand-play.constants';
import { isWallmasterHold } from './is-wallmaster-hold';
import { killRounds } from './kill-rounds';
import { liveDrops } from './live-drops';
import { liveName } from './live-name';
import { openPlay } from './open-play';
import { passFade } from './pass-fade';
import { withPad } from './with-pad';

const briefOf = (core: DevCore, { slot, type, world, health, immune, asleep, boss }: LiveSprite): object =>
  ({ slot, type, name: liveName(core, { slot, type }), world, health, immune, asleep, boss });

const fightersOf = (core: DevCore): LiveSprite[] =>
  readLiveSprites(core).filter((sprite) => sprite.hostile || sprite.asleep || sprite.boss);

const clearScreenTool = defineMcpTool({
  name: MCP_TOOL_NAMES.clearScreen,
  description: 'Kills every enemy of the screen Link is on except bosses with the kill-all cheat of the cheat '
    + 'console, sleeping ones and a Wallmaster that holds Link included, in three rounds of 20 frames, so one that appears late '
    + 'dies too and the deaths play out and the normal drops appear. The reply lists killed and '
    + 'survivors (slot, sprite type, world position, health, immune, boss, and why when nothing hurts it now) and the drops now on the ground; cleared is true when '
    + 'nothing hostile or asleep is left. partial:true means the 10 seconds of one call were over before the 60 frames (settledFrames ran), '
    + 'so read rotp_list_items a moment later for the drops. A boss and every part of it is never killed, so its fight ends the way the game '
    + 'ends it and its prize drops. Fight a survivor with rotp_action and rotp_use_item; rotp_invincible keeps Link from '
    + 'losing hearts in that fight. It needs the cheats and their combat category turned on for the profile, and fails with that reason when they are off.',
  destructive: true,
  args: {},
  run: () => runDevTool((core) => withPad(async (pad) => {
    if (!isWallmasterHold(core)) {
      await passFade(core, pad);
      openPlay(core);
    }
    if (!cheatCategoryAllowed('combat')) return { ok: false, error: NO_COMBAT_CHEATS };
    const { before, settled } = await killRounds(core, pad);
    const after = fightersOf(core);
    const isAlive = (sprite: LiveSprite): boolean =>
      after.some((left) => left.slot === sprite.slot && left.type === sprite.type);
    return {
      ok: true,
      cleared: after.length === 0,
      partial: settled < KILL_ROUNDS * KILL_ROUND_FRAMES,
      settledFrames: settled,
      killed: before.filter((sprite) => !isAlive(sprite)).map((sprite) => briefOf(core, sprite)),
      survivors: after.map((sprite) => ({ ...briefOf(core, sprite), ...(sprite.immune ? { why: UNTOUCHABLE } : {}) })),
      drops: liveDrops(core),
    };
  })),
});

export { clearScreenTool };
