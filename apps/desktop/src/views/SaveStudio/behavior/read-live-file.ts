/* @layer renderer-components @kind logic */
import { readLiveBlock, readLiveStatus } from '@app/game/save-studio-live';
import type { LiveStatus } from '@app/game/save-studio-live';
import type { SlotRef } from '../SaveStudio.type';
import type { LiveOffer, LiveRead } from './live-apply.type';
import { slotKey } from './slot-key';

const offerOf = ({ state, profileId, slot }: LiveStatus, target: SlotRef): LiveOffer => {
  if (state === 'no-game') return state;
  const sameFile = profileId === target.profileId && (slot === null || slot === target.slot);
  return sameFile ? state : 'other-file';
};

/** What the running game offers for a file of its profile, with the block it holds in memory when that file is in play. */
const readLiveFile = (target: SlotRef): LiveRead => {
  const offer = offerOf(readLiveStatus(), target);
  const block = offer === 'ready' ? readLiveBlock() : null;
  return { offer: offer === 'ready' && block === null ? 'not-in-play' : offer, key: slotKey(target), block };
};

export { readLiveFile };
