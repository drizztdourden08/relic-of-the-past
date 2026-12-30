/* @layer renderer-components @kind constants */
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { TrickGroup } from '@rotp/features';
import type { TrickState } from '@rotp/game-core';

const TRICK_GROUPS: readonly TrickGroup[] = ['movement', 'clips', 'items', 'bunny', 'dungeons', 'camera', 'bosses', 'oddities'];

const TRICK_TONES: Readonly<Record<TrickState, StatusTone>> = {
  possible: 'success',
  removed: 'warning',
  needs: 'neutral',
};

export { TRICK_GROUPS, TRICK_TONES };
