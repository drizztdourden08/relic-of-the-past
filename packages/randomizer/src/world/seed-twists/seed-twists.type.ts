/* @layer shared-game @kind types */
import type { DiggingGameRules } from '../digging-game';
import type { SellerTermsView } from '../sellers';

interface SeedTwists {
  fluteDigSpot?: number;
  diggingGame?: DiggingGameRules;
  fourSwordPalace?: boolean;
  hideMedallionSigns?: boolean;
  sellers?: SellerTermsView;
}

export type { SeedTwists };
