/* @layer renderer-components @kind types */
import type { ClientEvent } from '@drizztdourden08/brock-randomizer/archipelago';

type ReceivedEvent = Extract<ClientEvent, { type: 'item-received' }>;

export type { ReceivedEvent };
