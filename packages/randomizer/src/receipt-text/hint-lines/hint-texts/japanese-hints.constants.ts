/* @layer shared-game @kind data */
import type { HintTexts } from './hint-texts.type';

const JAPANESE_HINTS: HintTexts = {
  place: ['{place}に {item}が ある。', 'そこに {item}が ある。'],
  pair: ['{dungeon}の にしの 箱 2つに {first}と {second}が ある。', 'にしの 箱 2つに {first}と {second}が ある。'],
  item: ['{item}の ばしょは {place}。', '{item}は どこかに ある。'],
  sign: {
    on: ['テレパシーの かべが ヒントを くれる ことが ある。'],
    full: ['テレパシーの かべは みな ヒントを くれる。'],
  },
  fillers: [
    ['いしは だまって いる。 いしも やすみたい。'],
    ['くさを たくさん かれば 店が ひらける。'],
    ['ニワトリは かおを わすれない。 さきへ いこう。'],
    ['この かべは しろより ふるく ずっと じょうぶだ。'],
    ['ぜんぶ よんだ? 箱を あける ほうが はやい。'],
    ['ここで ゆうしゃが けいこを した。 ツボは みな われた。'],
    ['すこし やすもう。 めいろは にげない。'],
    ['ちずは 見て こそ やくに 立つ。'],
    ['むかしの ゆうしゃが 名を かいた。 雨が それを けした。'],
    ['水の 音が したら すぐに あしが ぬれる。'],
  ],
};

export { JAPANESE_HINTS };
