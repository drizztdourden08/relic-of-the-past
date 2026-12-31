/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ApServerPacket } from '@drizztdourden08/brock-randomizer/archipelago';
import { parseSlotData } from '@rotp/randomizer';
import { log } from '@app/log-bus';
import { saveRoomGreeting } from '@app/storage/profile-data-store';
import { namesOfRoom } from './names-of-room';
import { roomAddressOf } from './room-address-of';
import type { HeardGreeting } from './room-seed.type';

const lineOf = (packet: ApServerPacket): string => JSON.stringify([packet]);

const keep = ({ lines, room, games }: HeardGreeting): void => {
  const { active } = useProfilesStore.getState();
  const { roomInfo, connected, scouts } = lines;
  const names = room === null ? null : namesOfRoom(room, games);
  if (active?.randomizer === undefined || names === null) return;
  if (roomInfo === undefined || connected === undefined || scouts === undefined) return;
  void saveRoomGreeting(active.id, { ...roomAddressOf(active.randomizer), roomInfo, names, connected, scouts });
  log.randomizer('[Online] The seed of this room is kept for a start without the server');
};

const hearPacket = (heard: HeardGreeting, packet: ApServerPacket): void => {
  const { lines } = heard;
  if (packet.cmd === 'RoomInfo') {
    heard.room = packet;
    lines.roomInfo = lineOf(packet);
  } else if (packet.cmd === 'DataPackage') {
    Object.assign(heard.games, packet.data?.games);
  } else if (packet.cmd === 'Connected' && parseSlotData(packet.slot_data).kind === 'ok') {
    lines.connected = lineOf(packet);
    heard.locations = packet.checked_locations.length + packet.missing_locations.length;
  } else if (packet.cmd === 'LocationInfo' && heard.locations > 0 && packet.locations?.length === heard.locations) {
    lines.scouts = lineOf(packet);
    keep(heard);
  }
};

const hearGreeting = (): ((text: string) => void) => {
  const heard: HeardGreeting = { lines: {}, room: null, games: {}, locations: 0 };
  return (text) => {
    for (const packet of parseServerPackets(text)) hearPacket(heard, packet);
  };
};

export { hearGreeting };
