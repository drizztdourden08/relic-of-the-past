/* @layer renderer-components @kind types */
import type { HudShipProblem } from '@rotp/hud';

interface ShipProblemsProps {
  problems: readonly HudShipProblem[];
  onGoTo: (rootKey: string) => void;
  onAddNotices: () => void;
}

export type { ShipProblemsProps };
