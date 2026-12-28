/* @layer renderer-lib @kind logic */
import { getMasterAudioTarget, routeMasterOutput, subscribeGameState } from '@rotp/game-core';
import type { MasterAudioTarget } from '@rotp/game-core';
import { attachTap } from './attach-tap';
import { TARGET_RETRY_MS } from './sound-feed.constants';
import type { SoundFeed, SoundFeedDeps, SoundTap, SoundWant } from './sound-feed.type';

interface FeedState {
  want: SoundWant;
  tap: SoundTap | null;
  attaching: AudioContext | null;
  retry: ReturnType<typeof setTimeout> | null;
  isStopped: boolean;
}

const createSoundFeed = (deps: SoundFeedDeps): SoundFeed => {
  const state: FeedState = { want: { wanted: false, keepLocal: true }, tap: null, attaching: null, retry: null, isStopped: false };

  const release = (): void => {
    routeMasterOutput({ tap: null, keepLocal: true });
    state.tap?.detach();
    state.tap = null;
  };

  const clearRetry = (): void => {
    if (state.retry !== null) clearTimeout(state.retry);
    state.retry = null;
  };

  const attach = async ({ ctx: context, bufferMs }: MasterAudioTarget): Promise<void> => {
    state.attaching = context;
    try {
      const tap = await attachTap({ context, bufferMs }, deps);
      if (state.attaching !== context || !state.want.wanted) return tap.detach();
      state.tap = tap;
    } catch {
      state.tap = null;
    } finally {
      if (state.attaching === context) state.attaching = null;
    }
    return undefined;
  };

  const sync = (): void => {
    clearRetry();
    if (state.isStopped || !state.want.wanted) return release();
    const target = getMasterAudioTarget();
    if (!target) {
      release();
      state.retry = setTimeout(sync, TARGET_RETRY_MS);
      return undefined;
    }
    if (state.tap && state.tap.context !== target.ctx) release();
    if (state.tap) return routeMasterOutput({ tap: state.tap.node, keepLocal: state.want.keepLocal });
    if (state.attaching !== target.ctx) void attach(target).then(sync);
    return undefined;
  };

  const unsubscribe = subscribeGameState(({ status }) => {
    if (status === 'running' && state.want.wanted) sync();
  });

  return {
    apply: (want) => {
      state.want = want;
      sync();
    },
    stop: () => {
      state.isStopped = true;
      state.attaching = null;
      unsubscribe();
      sync();
    },
  };
};

export { createSoundFeed };
