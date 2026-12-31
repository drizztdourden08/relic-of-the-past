/* @layer bridge-wasm @kind logic */
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import { hintedPlacesInRoom } from './hinted-places-in-room';
import { hintsInPacket } from './hints-in-packet';
import { isOwnConnection } from './is-own-connection';
import { roomHintsState } from './room-hints-state';
import { tellRoomHints } from './tell-room-hints';

const watchRoomHints = (send: (text: string) => void): ((text: string) => void) => {
  const own: { slot: number; key: string | null } = { slot: 0, key: null };
  const enter = (team: number, slot: number): void => {
    own.slot = slot;
    own.key = `_read_hints_${team}_${slot}`;
    roomHintsState.places = [];
    send(JSON.stringify([{ cmd: 'Get', keys: [own.key] }, { cmd: 'SetNotify', keys: [own.key] }]));
  };
  const hear = (value: unknown): void => {
    roomHintsState.places = hintedPlacesInRoom(value, own.slot);
    tellRoomHints();
  };
  return (text) => {
    for (const packet of parseServerPackets(text)) {
      if (packet.cmd === 'Connected' && isOwnConnection(packet)) enter(packet.team, packet.slot);
      const hints = hintsInPacket(packet, own.key);
      if (hints !== undefined) hear(hints);
    }
  };
};

export { watchRoomHints };
