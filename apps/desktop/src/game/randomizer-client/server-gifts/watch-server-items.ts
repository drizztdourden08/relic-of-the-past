/* @layer bridge-wasm @kind logic */
import { parseServerPackets } from '@drizztdourden08/brock-randomizer/archipelago';
import { serverGiftsState } from './server-gifts-state';

const watchServerItems = (): ((text: string) => void) => {
  let slot: number | null = null;
  return (text) => {
    for (const packet of parseServerPackets(text)) {
      if (packet.cmd === 'Connected') slot = packet.slot;
      if (packet.cmd !== 'ReceivedItems') continue;
      serverGiftsState.slot = slot;
      serverGiftsState.items = [...serverGiftsState.items.slice(0, packet.index), ...(packet.items ?? [])];
    }
  };
};

export { watchServerItems };
