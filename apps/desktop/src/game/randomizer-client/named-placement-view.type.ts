/* @layer bridge-wasm @kind types */
import type { CheckId } from '@rotp/game-data';
import type { PlacementView } from '@rotp/randomizer';

interface NamedPlacementView extends PlacementView { pictureByCheck: Map<CheckId, string> }

export type { NamedPlacementView };
