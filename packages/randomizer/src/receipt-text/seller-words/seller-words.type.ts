/* @layer shared-game @kind types */
interface SellerPhrases {
  great: string;
  good: string;
  small: string;
  foreign: string;
  secret: string;
}

type SellerPhraseKey = keyof SellerPhrases;

export type { SellerPhraseKey, SellerPhrases };
