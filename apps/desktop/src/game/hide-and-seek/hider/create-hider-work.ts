/* @layer bridge-wasm @kind logic */
import { cluesAtStep, createReferee, stepAt, warmthOf } from '@rotp/play-modes';
import { hidePieces } from '@app/stores/hide-piece-feed';
import { useHideStore } from '@app/stores/hide-store';
import { CLUES_EVERY_MS, LAST_CHANCE_MS, WARMTH_EVERY_MS } from '../hide-and-seek.constants';
import type { Keeper } from '../keeper.type';
import { readSpot } from '../read-spot';
import { clueValues } from './clue-values';
import { createGroundWatch } from './create-ground-watch';
import { createPieceSender } from './create-piece-sender';
import type { HiderTurn, HidingNow, SeekingNow } from './hider.type';
import { createWallTest } from './wall-test';
import { wayBetween } from './way-between';

const createHiderWork = (keeper: Keeper, { rules: { found: foundRules }, round: { number } }: HiderTurn['game']) => {
  const ground = createGroundWatch(`${keeper.table()?.id ?? ''}:${number}`);
  const referee = createReferee({ found: foundRules });
  const isWall = createWallTest();
  const sendPiece = createPieceSender(keeper.sendPiece, hidePieces.set);
  const ways = new Map<string, number>();
  let isSettled = false;
  let cluesAt = -Infinity;
  let warmthAt = -Infinity;

  const judge = (round: SeekingNow, { pose, at }: HiderTurn): void => {
    const hider = readSpot(pose);
    const poses = keeper.poses();
    const seekers = new Map(round.seekers.flatMap((name) => {
      const seeker = poses.get(name);
      return seeker === undefined ? [] : [[name, readSpot(seeker)] as const];
    }));
    const { found, close } = referee({ hider, seekers, isWallBetween: (seeker) => isWall(hider, seeker), at });
    if (keeper.judge === null) for (const name of found) keeper.ask('found', name);
    useHideStore.setState({ close });
  };

  const tellClues = (round: SeekingNow, { game, pose, at }: HiderTurn): void => {
    const step = stepAt(game.rules, at - round.since);
    if (at - cluesAt > CLUES_EVERY_MS) {
      cluesAt = at;
      const values = clueValues(game.rules, step, { pose, screenId: ground.screenId() });
      keeper.tell({ kind: 'clues', round: round.number, values });
      useHideStore.setState({ clues: values });
    }
    if (at - warmthAt < WARMTH_EVERY_MS || !cluesAtStep(game.rules, step).includes('warmth')) return;
    warmthAt = at;
    for (const [name, other] of keeper.poses()) {
      const way = wayBetween(pose, other);
      keeper.tell({ kind: 'warmth', warmth: warmthOf(ways.get(name) ?? null, way) }, name);
      ways.set(name, way);
    }
  };

  return {
    hide: ({ until }: HidingNow, turn: HiderTurn): void => {
      ground.look(turn);
      if (until !== null && until - turn.at < LAST_CHANCE_MS) ground.hideSomewhere(turn);
      const spot = ground.lastGood();
      if (spot !== null) keeper.judge?.seal(spot);
    },
    seek: (round: SeekingNow, turn: HiderTurn): void => {
      if (!isSettled) {
        isSettled = true;
        ground.settle(turn, keeper.judge !== null);
        return;
      }
      ground.look(turn);
      ground.keepIn(turn);
      judge(round, turn);
      if (turn.game.rules.hiderMoves !== 'still' && readSpot(turn.pose).place.firm) keeper.judge?.seal(readSpot(turn.pose));
      tellClues(round, turn);
      const { game, at, pose } = turn;
      sendPiece({ game, round, step: stepAt(game.rules, at - round.since) }, readSpot(pose).place.firm);
    },
    screenId: ground.screenId,
  };
};

export { createHiderWork };
