/* @layer renderer-hud @kind logic */
import type { HudAction, HudMenuPress } from '@rotp/hud';

const zoomOf = (presses: readonly HudMenuPress[], actOf: (on: HudMenuPress) => HudAction | undefined): number => presses
  .filter((on) => on !== 'confirm')
  .reduce((way, on) => {
    const act = actOf(on);
    return act?.do === 'step-zoom' ? act.by : way;
  }, 0);

export { zoomOf };
