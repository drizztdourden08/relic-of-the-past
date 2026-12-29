/* @layer bridge-wasm @kind logic */
import { mayHiderBeAt } from '@rotp/play-modes';
import type { HideRules, HidingFault, Spot } from '@rotp/play-modes';
import { useHideStore } from '@app/stores/hide-store';
import { readSpot } from '../read-spot';
import { checkGround } from './check-ground';
import { createStandWatch } from './create-stand-watch';
import { groundMemory } from './ground-memory';
import type { HiderTurn } from './hider.type';
import { putBack } from './put-back';
import { putSomewhere } from './put-somewhere';

const createGroundWatch = (round: string) => {
  let good = groundMemory.read(round);
  const isRestored = good !== null;
  let hid: Spot | null = null;
  const standing = createStandWatch();
  let isSomewhere = false;
  let screenId: string | null = null;

  const goBack = (why: HidingFault | null, rules: HideRules): void => {
    if (!(good === null ? putSomewhere(rules) : putBack(good))) return;
    screenId = good?.screenId ?? null;
    useHideStore.setState(({ putBack: times }) => ({ putBack: times + 1, fault: why }));
  };

  const judge = ({ game, pose, at }: HiderTurn): HidingFault | null => {
    standing.checked(at);
    const check = checkGround(game.rules, pose);
    if (check === null) return 'not-standing';
    ({ screenId } = check);
    if (check.fault === null) {
      good = { spot: readSpot(pose), entrance: pose.entrance, screenId };
      groundMemory.keep(round, good);
    }
    useHideStore.setState({ fault: check.fault });
    return check.fault;
  };

  return {
    look: (turn: HiderTurn): void => {
      if (standing.isDue(readSpot(turn.pose), turn.at)) judge(turn);
    },
    screenId: (): string | null => screenId,
    lastGood: (): Spot | null => good?.spot ?? null,
    hideSomewhere: ({ game: { rules } }: HiderTurn): void => {
      if (good === null && !isSomewhere) isSomewhere = putSomewhere(rules);
    },
    settle: (turn: HiderTurn, isSealed: boolean): void => {
      if ((isSealed || isRestored) && good !== null) {
        hid = good.spot;
        if (!mayHiderBeAt({ hiderMoves: 'still' }, hid, readSpot(turn.pose))) goBack(null, turn.game.rules);
        return;
      }
      const fault = judge(turn);
      if (fault !== null) goBack(fault, turn.game.rules);
      hid = good?.spot ?? null;
    },
    keepIn: ({ game, pose }: HiderTurn): void => {
      const now = readSpot(pose);
      if (!now.place.firm) return;
      hid ??= now;
      if (!mayHiderBeAt(game.rules, hid, now)) goBack(null, game.rules);
    },
  };
};

export { createGroundWatch };
