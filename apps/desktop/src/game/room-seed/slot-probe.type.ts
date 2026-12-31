/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { CreateSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RotpSlotData } from '@rotp/randomizer';

/** `why` is set when the room answered and does not let the slot in. */
type SlotProbe = { ok: true; slotData: RotpSlotData } | { ok: false; error: string; why?: Text };

interface ProbeTarget {
  url: string;
  slot: string;
  password: string | null;
  createSocket?: CreateSocket;
}

interface ProbeAttempt {
  result: SlotProbe;
  opened: boolean;
}

export type { ProbeAttempt, ProbeTarget, SlotProbe };
