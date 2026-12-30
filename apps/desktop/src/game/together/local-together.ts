/* @layer bridge-wasm @kind logic */
import { SHARE_PRESETS } from '@rotp/play-together';
import type { RoomRules, SharePresetId } from '@rotp/play-together';
import { portFor } from '@rotp/hub-contracts';
import { startupFlag } from '@app/launch-flags/startup-flag';
import { hideAndSeek, localKeeperOf, splitLink } from '../hide-and-seek';
import { openLocalLink } from './open-local-link';
import { startTogether } from './start-together';
import type { JoinChoice } from './together.type';

const isPreset = (value: unknown): value is SharePresetId => typeof value === 'string' && value in SHARE_PRESETS;

const createLocalTogether = () => {
  let leaveRoom: (() => void) | null = null;
  let rules: RoomRules | null = null;

  const leave = (): void => {
    hideAndSeek.stop();
    leaveRoom?.();
    leaveRoom = null;
    rules = null;
  };

  const join = (choice: JoinChoice): void => {
    leave();
    const { channel, list } = openLocalLink(portFor('together'));
    const { together, hide } = splitLink(channel);
    leaveRoom = startTogether({ channel: together, list }, choice, (chosen) => { rules = chosen; });
    hideAndSeek.start(localKeeperOf(hide, choice.name), choice.name);
  };

  return {
    isOffered: (): boolean => import.meta.env.DEV && typeof startupFlag('play-together') === 'string',
    start: (): void => {
      const name = startupFlag('play-together');
      const share = startupFlag('play-together-share');
      if (import.meta.env.DEV && typeof name === 'string') join({ name, share: isPreset(share) ? share : 'everything' });
    },
    join,
    leave,
    rules: (): RoomRules | null => rules,
    isJoined: (): boolean => leaveRoom !== null,
  };
};

const localTogether = createLocalTogether();

export { localTogether };
