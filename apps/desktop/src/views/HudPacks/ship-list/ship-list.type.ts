/* @layer renderer-components @kind types */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import type { HudLayout, HudShipProblem, HudWords } from '@rotp/hud';
import type { Translate } from '@app/hud-layout-editing/translate.type';

type ShipState = 'pass' | 'fail' | 'skip';

type AddedSlot = 'notices' | 'menu';

interface ShipPlace { screen: string; element?: string }

interface ShipAddition { slot: AddedSlot; source: HudLayout }

interface ShipRow {
  id: string;
  label: string;
  state: ShipState;
  detail?: string;
  place?: ShipPlace;
  add?: ShipAddition;
}

interface ShipPoint {
  id: string;
  label: Message;
  covers: (problem: HudShipProblem) => boolean;
  inMenu?: boolean;
}

interface ShipTools {
  layout: HudLayout;
  t: Translate;
  text: (value: Text) => string;
  say: (words: HudWords) => string;
}

export type { AddedSlot, ShipAddition, ShipPlace, ShipPoint, ShipRow, ShipState, ShipTools };
