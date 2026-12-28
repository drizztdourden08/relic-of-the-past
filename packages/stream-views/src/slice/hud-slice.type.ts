/* @layer shared-types @kind types */
import type { GameUIState, ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { CountdownTrack, HudLayout } from '@rotp/hud';

interface StreamHudControls {
  scheme: string;
  bindings: ModernBindings | null;
  assignments: Record<SlotIndex, SlotAssignment>;
}

interface StreamHudValues {
  game: GameUIState;
  countdown: CountdownTrack;
  controls: StreamHudControls;
  extraArmorPct: number;
}

interface HudSlice {
  values: StreamHudValues;
  layout: HudLayout;
}

export type { HudSlice, StreamHudControls, StreamHudValues };
