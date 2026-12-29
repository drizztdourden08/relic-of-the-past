/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { hintLineOf, tellerTale } from '@rotp/randomizer';
import type { TellerHelp } from '@rotp/randomizer';
import type { TellerRound, TellerSpot } from './tellers.type';

const clearLine = ({ placement, voice: { voice, foreignItemOf, shownPlayerOf } }: TellerRound, { check: location }: TellerSpot): ReceiptLine => {
  const foreign = foreignItemOf?.(location);
  if (foreign?.item === undefined) return hintLineOf({ kind: 'item', location, messageId: 0 }, placement.locations, voice, shownPlayerOf);
  const { item, owner: player, game } = foreign;
  return hintLineOf({ kind: 'place', location, foreign: { item, player, game }, messageId: 0 }, placement.locations, voice, shownPlayerOf);
};

const taleLine = (round: TellerRound, help: TellerHelp, spot: TellerSpot): ReceiptLine => {
  const { voice } = round.voice;
  if (help === 'clear') return clearLine(round, spot);
  if (help === 'way') return tellerTale('way', spot.check, voice);
  return tellerTale(spot.isMajor ? 'needed' : 'useful', spot.check, voice);
};

export { taleLine };
