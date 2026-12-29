/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const JAPANESE_TELLERS: TellerTexts = {
  greeting: ['わたしには すべてが 見える。 なにを しりたい?', 'なにを しりたい?'],
  help: { reading: 'うらない', hint: 'ヒント', clear: 'くわしい ヒント', way: 'みち' },
  free: 'ただ',
  show: '{item}を 見せる',
  more: 'ほかの こと',
  leave: 'なにも',
  needed: ['ひつような ものが ここに ある。 {place}。', 'ひつような ものは {place}。'],
  useful: ['小さな ものが ここに ある。 {place}。', '小さな ものは {place}。'],
  way: ['わたしが 引く 光の みちを たどれ。 行き先は {place}。', '光の みちは {place}へ。'],
  broke: ['おだいが たりない。 そろえて また 来なさい。'],
  nothing: ['すいしょうは くらい。 今日は なにも 見えない。'],
};

export { JAPANESE_TELLERS };
