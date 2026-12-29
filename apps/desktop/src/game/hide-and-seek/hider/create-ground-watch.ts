/* @layer bridge-wasm @kind logic */
import { mayHiderBeAt } from '@rotp/play-modes';
import type { HidingFault, Spot } from '@rotp/play-modes';
import { useHideStore } from '@app/stores/hide-store';
import { CHECK_EVERY_MS, STANDS_AFTER_MS } from '../hide-and-seek.constants';
import { readSpot } from '../read-spot';
import { checkGround } from './check-ground';
import type { GoodGround, HiderTurn } from './hider.type';
import { putBack } from './put-back';

const createGroundWatch = () => {
  let good: GoodGround | null = null;
  let hid: Spot | null = null;
  let seenAt = '';
  let stoodSince = 0;
  let checkedAt = -Infinity;
  let isChecked = false;
  let fault: HidingFault | null = null;
  let screenId: string | null = null;

  const goBack = (why: HidingFault | null): void => {
    if (good === null || !putBack(good)) return;
    useHideStore.setState(({ putBack: times }) => ({ putBack: times + 1, fault: why }));
    checkedAt = -Infinity;
  };

  const look = ({ game, pose, at }: HiderTurn): void => {
    const spot = readSpot(pose);
    const here = `${spot.place.world}:${spot.place.screen}:${spot.x}:${spot.y}`;
    if (here !== seenAt) {
      seenAt = here;
      stoodSince = at;
      isChecked = false;
    }
    if (isChecked || !spot.place.firm || at - stoodSince < STANDS_AFTER_MS || at - checkedAt < CHECK_EVERY_MS) return;
    checkedAt = at;
    const check = checkGround(game.rules, pose);
    if (check === null) return;
    isChecked = true;
    ({ fault, screenId } = check);
    if (fault === null) good = { spot, entrance: pose.entrance };
    useHideStore.setState({ fault });
  };

  return {
    look,
    screenId: (): string | null => screenId,
    settle: (turn: HiderTurn): void => {
      checkedAt = -Infinity;
      stoodSince = -Infinity;
      isChecked = false;
      look(turn);
      const now = readSpot(turn.pose);
      if (good !== null && (!isChecked || fault !== null)) goBack(fault);
      hid = good?.spot ?? now;
    },
    keepIn: ({ game, pose }: HiderTurn): void => {
      const now = readSpot(pose);
      if (hid === null || !now.place.firm || mayHiderBeAt(game.rules, hid, now)) return;
      goBack(null);
    },
  };
};

export { createGroundWatch };
