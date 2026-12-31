/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ApServerPacket } from '@drizztdourden08/brock-randomizer/archipelago';
import { parseSlotData } from '@rotp/randomizer';
import { log } from '@app/log-bus';
import { saveRoomGreeting } from '@app/storage/profile-data-store';
import { roomAddressOf } from './room-address-of';
import type { GreetingLines } from './room-seed.type';

const lineOf = (packet: ApServerPacket): string => JSON.stringify([packet]);

const keep = (lines: GreetingLines): void => {
  const { active } = useProfilesStore.getState();
  const { roomInfo, connected, scouts } = lines;
  if (active?.randomizer === undefined || roomInfo === undefined || connected === undefined || scouts === undefined) return;
  void saveRoomGreeting(active.id, { ...roomAddressOf(active.randomizer), roomInfo, connected, scouts });
  log.randomizer('[Online] The seed of this room is kept for a start without the server');
};

const hearPacket = (lines: GreetingLines, packet: ApServerPacket): void => {
  if (packet.cmd === 'RoomInfo') lines.roomInfo = lineOf(packet);
  else if (packet.cmd === 'Connected' && parseSlotData(packet.slot_data).kind === 'ok') lines.connected = lineOf(packet);
  else if (packet.cmd === 'LocationInfo' && lines.scouts === undefined) {
    lines.scouts = lineOf(packet);
    keep(lines);
  }
};

/** Follows one line to the server and keeps what a later start without the server needs. */
const hearGreeting = (): ((text: string) => void) => {
  const lines: GreetingLines = {};
  return (text) => {
    for (const packet of parseServerPackets(text)) hearPacket(lines, packet);
  };
};

export { hearGreeting };
