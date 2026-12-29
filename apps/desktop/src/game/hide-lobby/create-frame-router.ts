/* @layer bridge-wasm @kind logic */
import { placeKeyOf } from '@rotp/play-modes';
import { poseOfMessage } from '@rotp/play-together';
import { useHideStore } from '@app/stores/hide-store';
import { readSpot } from '../hide-and-seek';
import type { FrameRouter } from '../play-lobby';
import { NAMED_EVERY_MS } from './hide-lobby.constants';

const createFrameRouter = (): FrameRouter => {
  let named = '';
  let namedAt = -Infinity;

  return (bytes) => {
    const pose = poseOfMessage(bytes);
    const { game, me } = useHideStore.getState();
    const kind = game?.round.kind;
    if (pose === null || (kind !== 'hiding' && kind !== 'seeking')) return {};
    const place = placeKeyOf(readSpot(pose).place);
    if (game?.round.hider === me) return kind === 'hiding' ? null : { place };
    const now = performance.now();
    if (place === named && now - namedAt < NAMED_EVERY_MS) return {};
    named = place;
    namedAt = now;
    return { place };
  };
};

export { createFrameRouter };
