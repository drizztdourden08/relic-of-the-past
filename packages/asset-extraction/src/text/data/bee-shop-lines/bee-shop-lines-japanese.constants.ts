/* @layer shared-asset-extraction @kind constants */
import type { BeeShopLines } from './bee-shop-lines.type';

const DOTS = String.fromCharCode(0x2026);

const BEE_SHOP_LINES_JAPANESE: BeeShopLines = [
  `あの 金のハチは${DOTS}[2]わたしたちの ほこりです。[Waitkey][Scroll]めずらしい ハチなので[Scroll]おゆずり できません。`,
  `おや! めずらしい ハチを[2]おもちですね${DOTS}[3]${DOTS}${DOTS}[Waitkey][Scroll]思ったほど めずらしく[Scroll]ないのかも しれません。`,
  'ありがとうございます![2]金のハチは とても[3]きれいでしょう?',
  'ありがとうございます![2]それは ようせいです。[3]だいじに してくださいね!',
];

export { BEE_SHOP_LINES_JAPANESE };
