/* @layer bridge-wasm @kind logic */
import type { ApServerPacket } from '@drizztdourden08/brock-randomizer/archipelago';

const hintsInPacket = (packet: ApServerPacket, key: string | null): unknown => {
  if (key === null) return undefined;
  if (packet.cmd === 'Retrieved') return packet.keys?.[key];
  return packet.cmd === 'SetReply' && packet.key === key ? packet.value : undefined;
};

export { hintsInPacket };
