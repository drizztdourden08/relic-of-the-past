/* @layer shared-hud @kind types */
import type { HudNoticeKind } from '../types/hud-notices';
import type { REACHED_LISTS } from './shipping.constants';

type HudReachedList = typeof REACHED_LISTS[number];

interface HudProblemPlace {
  screen?: string;
  element?: string;
  part?: string;
  field?: string;
}

type HudShipProblem =
  | (HudProblemPlace & { code: 'broken' })
  | { code: 'notices-missing' }
  | { code: 'notice-untitled'; screen: string; notice: HudNoticeKind }
  | { code: 'menu-missing' }
  | { code: 'entries-not-reached'; screen: string; element?: string; list: HudReachedList }
  | { code: 'close-hint-missing'; screen: string };

type HudShipCode = HudShipProblem['code'];

export type { HudProblemPlace, HudReachedList, HudShipCode, HudShipProblem };
