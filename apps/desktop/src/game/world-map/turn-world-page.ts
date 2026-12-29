/* @layer renderer-lib @kind logic */
import type { HudWorldEffect } from '@rotp/hud';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { otherSide } from './other-side';
import { pressPin } from './press-pin';
import { sideHere } from './side-here';

const turnWorldPage = ({ do: wish }: HudWorldEffect): void => {
  const { side, cursor, showSide } = useWorldMapStore.getState();
  const here = sideHere(useGameUIStore.getState().map.overworldScreenIndex);
  const shown = side ?? here;
  if (wish === 'set-pin') return cursor ? pressPin({ side: shown, ...cursor }) : undefined;
  const next = otherSide(shown);
  return showSide(next === here ? null : next);
};

export { turnWorldPage };
