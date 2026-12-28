/* @layer renderer-lib @kind logic */
import type { ModernSlot } from '@rotp/game-data';
import type { HudControllerKind, HudControls } from '@rotp/hud';

const controlsOf = (kind: HudControllerKind, slots: readonly ModernSlot[]): HudControls => ({
  kind,
  slots: slots.map(({ index, position, binding }) => ({
    slot: index, at: binding.type === 'keyboard' ? binding.code : position ?? null,
  })),
});

export { controlsOf };
