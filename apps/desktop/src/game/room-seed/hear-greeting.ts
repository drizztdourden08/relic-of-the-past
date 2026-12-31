/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ApServerPacket } from '@drizztdourden08/brock-randomizer/archipelago';
import { parseSlotData } from '@rotp/randomizer';
import { log } from '@app/log-bus';
import { saveRoomGreeting } from '@app/storage/profile-data-store';
import { roomAddressOf } from './room-address-of';
import type { GreetingLines, HeardGreeting } from './room-seed.type';

const lineOf = (packet: ApServerPacket): string => JSON.stringify([packet]);

const keep = ({ roomInfo, connected, scouts }: GreetingLines): void => {
  const { active } = useProfilesStore.getState();
  if (active?.randomizer === undefined || roomInfo === undefined || connected === undefined || scouts === undefined) return;
  void saveRoomGreeting(active.id, { ...roomAddressOf(active.randomizer), roomInfo, connected, scouts });
  log.randomizer('[Online] The seed of this room is kept for a start without the server');
};

const hearPacket = (heard: HeardGreeting, packet: ApServerPacket): void => {
  const { lines } = heard;
  if (packet.cmd === 'RoomInfo') lines.roomInfo = lineOf(packet);
  else if (packet.cmd === 'Connected' && parseSlotData(packet.slot_data).kind === 'ok') {
    lines.connected = lineOf(packet);
    heard.locations = packet.checked_locations.length + packet.missing_locations.length;
  } else if (packet.cmd === 'LocationInfo' && heard.locations > 0 && packet.locations?.length === heard.locations) {
    lines.scouts = lineOf(packet);
    keep(lines);
  }
};

const hearGreeting = (): ((text: string) => void) => {
  const heard: HeardGreeting = { lines: {}, locations: 0 };
  return (text) => {
    for (const packet of parseServerPackets(text)) hearPacket(heard, packet);
  };
};

export { hearGreeting };
