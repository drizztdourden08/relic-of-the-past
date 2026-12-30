/* @layer shared-types @kind types */
import type { DeviceFamily, GameUIState, ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { CountdownTrack, HudControllerKind, HudLayout } from '@rotp/hud';

interface StreamHudControls {
  scheme: string;
  family: DeviceFamily | null;
  controllerKind: HudControllerKind | null;
  bindings: ModernBindings | null;
  assignments: Record<SlotIndex, SlotAssignment>;
}

interface StreamHudValues {
  game: GameUIState;
  countdown: CountdownTrack;
  dayHour: number | null;
  controls: StreamHudControls;
  extraArmorPct: number;
}

interface HudSlice {
  values: StreamHudValues;
  layout: HudLayout;
}

export type { HudSlice, StreamHudControls, StreamHudValues };
