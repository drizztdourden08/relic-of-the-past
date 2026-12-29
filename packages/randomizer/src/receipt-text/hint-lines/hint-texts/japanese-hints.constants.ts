/* @layer shared-game @kind data */
import type { HintTexts } from './hint-texts.type';

const JAPANESE_HINTS: HintTexts = {
  place: ['{place}に {item}が ある。', '{place}に {item}。'],
  giver: ['{place}が {item}を 持って いる。', '{place}に {item}。'],
  pair: ['{dungeon}の にしの 箱 2つに {first}と {second}が ある。', '{dungeon} にしの 箱 {first}と {second}。'],
  item: ['{item}の ばしょは {place}。', '{item}は {place}。'],
  owned: '{player}の {item}',
  ownedAlone: '{player}の アイテム',
  far: [['{item}は {player}の せかいに ある。', '{item}は {player}の せかい。'], ['ばしょは {place}。']],
  farGiver: [['{player}の せかいの {place}が', '{player}の {place}が'], ['{item}を 持って いる。']],
  farAlone: ['{item}は {player}の せかいに ある。'],
  hidden: {
    owned: 'ほかの プレイヤーの {item}',
    ownedAlone: 'ほかの プレイヤーの アイテム',
    far: ['{item}の ばしょは ほかの プレイヤーの せかいの {place}。', '{item}は べつの せかいの {place}。'],
    farAlone: ['{item}は ほかの プレイヤーの せかいに ある。'],
  },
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
