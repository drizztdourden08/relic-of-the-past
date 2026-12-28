/* @layer renderer-lib @kind types */
import type { ControlSchemeId } from '@rotp/features';
import type { InputBinding, ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { DetectedDevice, ExtraVerb, InputProfile } from '@rotp/input-mapping';
import type { PadFamily } from '@drizztdourden08/brock-input';
import type { PadLook } from '@app/input/pad-art';

interface DisplayControl { position: string; label: string; icon: string }

interface DisplayPad {
  key: string;
  name: string;
  look: PadLook;
  family: PadFamily;
  hasButton: readonly boolean[];
  controls: readonly DisplayControl[];
}

interface PadReading { buttons: boolean[]; axes: number[] }

type PadReadings = Readonly<Record<string, PadReading>>;

interface DisplayMapping {
  scheme: ControlSchemeId;
  profile: InputProfile | null;
  devices: DetectedDevice[];
  bindings: ModernBindings | null;
  assignments: Readonly<Record<SlotIndex, SlotAssignment>>;
  others: readonly InputBinding[];
  extraVerbs: readonly ExtraVerb[];
  allowed: { keyboard: boolean; pads: readonly string[] };
}

interface InputDisplay {
  pads: readonly DisplayPad[];
  readings: PadReadings;
  keys: readonly string[];
  active: string;
  mapping: DisplayMapping | null;
}

type DisplaySetup = Pick<InputDisplay, 'pads' | 'mapping'>;

type DisplayLive = Pick<InputDisplay, 'readings' | 'keys' | 'active'>;

type DisplayFrame = Pick<InputDisplay, 'readings' | 'keys'>;

interface InputDisplaySource {
  getState: () => InputDisplay;
  subscribe: (listener: () => void) => () => void;
}

export type {
  DisplayControl, DisplayFrame, DisplayLive, DisplayMapping, DisplayPad, DisplaySetup, InputDisplay, InputDisplaySource, PadReading, PadReadings,
};
