/* @layer shared-game @kind types */
import type { TellerHelp } from '../../../world/tellers';
import type { Lines } from '../../receipt-texts/receipt-texts.type';

interface TellerTexts {
  greeting: Lines;
  help: Readonly<Record<TellerHelp, string>>;
  free: string;
  show: string;
  more: string;
  leave: string;
  needed: Lines;
  useful: Lines;
  way: Lines;
  broke: Lines;
  nothing: Lines;
}

export type { TellerTexts };
