/* @layer renderer-components @kind types */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import type { HudLayout, HudShipProblem } from '@rotp/hud';
import type { LayoutPlace, PlaceNaming } from '@app/hud-layout-editing/place-name';

type ShipState = 'pass' | 'fail' | 'skip';

type AddedSlot = 'notices' | 'menu';

interface ShipAddition { slot: AddedSlot; source: HudLayout }

interface ShipRow {
  id: string;
  label: string;
  state: ShipState;
  detail?: string;
  place?: LayoutPlace;
  add?: ShipAddition;
}

interface ShipPoint {
  id: string;
  label: Message;
  covers: (problem: HudShipProblem) => boolean;
  inMenu?: boolean;
}

interface ShipTools extends PlaceNaming {
  text: (value: Text) => string;
}

export type { AddedSlot, ShipAddition, ShipPoint, ShipRow, ShipState, ShipTools };
