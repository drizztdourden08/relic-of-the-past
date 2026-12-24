/* @layer shared-hud @kind types */
import type { HudMenuState } from '../menu-state.type';

interface Landing { visited: HudMenuState['visited']; numbers: Readonly<Record<string, number>> }

export type { Landing };
