/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import { parseSlotData } from '@rotp/randomizer';
import { askRoom } from './ask-room';
import { loadGreeting } from './load-greeting';
import { roomAddressOf } from './room-address-of';
import type { RoomCheck } from './room-check.type';
import { ROOM_SILENT } from './room-seed.constants';
import type { KeptGreeting } from './room-seed.type';

const FREE: RoomCheck = { why: null, kept: null };

const problemOfKept = ({ connected }: KeptGreeting): Text | null => {
  const packet = parseServerPackets(connected).find(({ cmd }) => cmd === 'Connected');
  const read = parseSlotData(packet?.cmd === 'Connected' ? packet.slot_data : null);
  if (read.kind === 'ok') return null;
  return read.kind === 'version' ? read.message : ROOM_SILENT;
};

const checkKept = (kept: KeptGreeting | null): RoomCheck => {
  if (kept === null) return { why: ROOM_SILENT, kept: null };
  const why = problemOfKept(kept);
  return { why, kept: why === null ? kept : null };
};

/** Asks the room of an online profile before the game starts. A silent room leaves the seed of the last connection. */
const roomStartProblem = async ({ id, randomizer }: Pick<Profile, 'id' | 'randomizer'>): Promise<RoomCheck> => {
  if (randomizer?.mode !== 'online') return FREE;
  const answer = await askRoom(randomizer);
  if (answer.kind === 'welcome') return FREE;
  if (answer.kind === 'refused') return { why: answer.why, kept: null };
  return checkKept(await loadGreeting(id, roomAddressOf(randomizer)));
};

export { roomStartProblem };
