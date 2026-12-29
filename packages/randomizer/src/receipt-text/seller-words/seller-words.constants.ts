/* @layer shared-game @kind constants */
import type { ReceiptVoice } from '../receipt-voice';
import type { SellerPhrases } from './seller-words.type';

const SELLER_PHRASES: Readonly<Record<ReceiptVoice['language'], SellerPhrases>> = {
  en: { great: 'something you need', good: 'something good', small: 'a little thing', foreign: 'something for another hero', secret: 'a secret' },
  de: { great: 'etwas, das du brauchst', good: 'etwas Gutes', small: 'eine Kleinigkeit', foreign: 'etwas für einen anderen Helden', secret: 'ein Geheimnis' },
  fr: { great: 'une chose qu\'il te faut', good: 'une bonne chose', small: 'une petite chose', foreign: 'une chose pour un autre héros', secret: 'un secret' },
  es: { great: 'algo que necesitas', good: 'algo bueno', small: 'una cosita', foreign: 'algo para otro héroe', secret: 'un secreto' },
  it: { great: 'qualcosa che ti serve', good: 'qualcosa di buono', small: 'una cosetta', foreign: 'qualcosa per un altro eroe', secret: 'un segreto' },
  nl: { great: 'iets wat je nodig hebt', good: 'iets goeds', small: 'een kleinigheid', foreign: 'iets voor een andere held', secret: 'een geheim' },
  pl: { great: 'coś, czego potrzebujesz', good: 'coś dobrego', small: 'drobiazg', foreign: 'coś dla innego bohatera', secret: 'tajemnica' },
  pt: { great: 'algo de que você precisa', good: 'algo bom', small: 'uma coisinha', foreign: 'algo para outro herói', secret: 'um segredo' },
  sv: { great: 'något du behöver', good: 'något bra', small: 'en småsak', foreign: 'något åt en annan hjälte', secret: 'en hemlighet' },
  ja: { great: 'ひつような もの', good: 'いいもの', small: 'ちょっとした もの', foreign: 'ほかの ゆうしゃの もの', secret: 'ひみつの もの' },
};

export { SELLER_PHRASES };
