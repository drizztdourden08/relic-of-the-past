/* @layer renderer-app @kind logic */
import { PLACEMENT_SCHEMAS, queueDeliverer, rotpWorldGame } from '@rotp/randomizer';
import type { DeliveryAction, Placement } from '@rotp/randomizer';
import { defineRandomizerGame } from '@drizztdourden08/brock-randomizer';
import './rotp-randomizer-augment.type';
import { rotpCatalog } from '../options/rotp-catalog';
import { ROTP_LABELS, ROTP_MODES } from './rotp-modes.constants';
import { rotpApplier } from './rotp-applier';
import { rotpApStateStore } from './rotp-ap-state-store';
import { rotpArchipelago } from './rotp-archipelago';
import { rotpCoreSignal } from './rotp-core-signal';
import { describePlacement } from './rotp-describe';
import { isRotpPlacement } from './rotp-is-placement';
import { rotpMemoryBridge } from './rotp-memory-bridge';
import { rotpLogText } from './rotp-log-text';
import { rotpPoll } from './rotp-poll';
import { rotpProfile } from './rotp-profile';
import { rollRotpPlacement } from './rotp-roll';
import { onRotpJoined } from './rotp-on-joined';
import { rotpInventoryProvider } from './rotp-inventory-provider';
import { rotpTrackerProvider } from './rotp-tracker-provider';

const rotpRandomizer = defineRandomizerGame<Placement, DeliveryAction>({
  id: 'rotp',
  world: rotpWorldGame,
  placementSchemas: PLACEMENT_SCHEMAS,
  core: rotpCoreSignal,
  deliverer: queueDeliverer,
  roll: rollRotpPlacement,
  onJoined: onRotpJoined,
  describe: describePlacement,
  isPlacement: isRotpPlacement,
  memory: rotpMemoryBridge,
  applier: rotpApplier,
  apState: rotpApStateStore,
  archipelago: rotpArchipelago,
  poll: rotpPoll,
  logText: rotpLogText,
  profile: rotpProfile,
  catalog: rotpCatalog,
  modes: ROTP_MODES,
  labels: ROTP_LABELS,
  tracker: rotpTrackerProvider,
  inventory: rotpInventoryProvider,
});

export { rotpRandomizer };
