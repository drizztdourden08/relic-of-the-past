/* @layer shared-game @kind data */
import type { TranslatedTexts } from './receipt-texts.type';

const JAPANESE_FLAVOURS: TranslatedTexts['flavours'] = {
  'small-key': {
    first: [
      '{place}で {item}を 見つけた! これが さいしょだ。',
      '{place}で {item}を 見つけた!',
      '{item}を 手に入れた!',
      'カギを 手に入れた!',
    ],
    plain: ['{place}で {item}を 見つけた!', '{item}を 手に入れた!', 'カギを 手に入れた!'],
    last: [
      '{place}で {item}を 見つけた! もう 開かない とびらは ない。',
      '{place}で {item}を 見つけた!',
      '{item}を 手に入れた!',
      'カギを 手に入れた!',
    ],
  },
  'dungeon-item': {
    plain: [
      '{place}に {item}が のこされて いた!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'アイテムを 手に入れた!',
    ],
  },
  'heart-piece': {
    plain: ['{place}で {item}を 見つけた!', '{item}を 手に入れた!', 'ハートの かけらを 手に入れた!'],
    last: [
      '{place}で {item}を 見つけた! ハートが 1つ できた。',
      '{place}で {item}を 見つけた!',
      '{item}を 手に入れた!',
      'ハートの かけらを 手に入れた!',
    ],
  },
  'heart-container': {
    plain: [
      '{place}で {item}を 手に入れた! ハートが ふえた。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ハートが ふえた!',
    ],
    last: [
      '{place}で {item}を 手に入れた! これが 最後の ハートだ。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ハートが ふえた!',
    ],
  },
  bottle: {
    plain: [
      '{place}で {item}を 手に入れた! いつでも つかえる。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ビンを 手に入れた!',
    ],
    last: [
      '{place}で {item}を 手に入れた! これで 全部 そろった。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ビンを 手に入れた!',
    ],
  },
  'filled-bottle': {
    plain: ['{place}で {item}を 手に入れた! なかみも はいっている。', '{place}の {item}だ!', '{item}を 手に入れた!'],
    last: ['{place}で {item}を 手に入れた! これで 全部 そろった。', '{place}の {item}だ!', '{item}を 手に入れた!'],
  },
  crystal: {
    plain: [
      '{place}から {item}が すがたを あらわした!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'クリスタルを 手に入れた!',
    ],
    last: [
      '{place}から {item}が すがたを あらわした! これが 最後だ。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'クリスタルを 手に入れた!',
    ],
  },
  pendant: {
    plain: [
      '{item}は {place}で 守られて いた!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ペンダントを 手に入れた!',
    ],
    last: [
      '{item}は {place}で 守られて いた! ついに 3つ そろった。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ペンダントを 手に入れた!',
    ],
  },
  triforce: {
    plain: [
      '{place}から {item}を 取りもどした!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'トライフォースの かけらを 手に入れた!',
    ],
  },
  progressive: {
    plain: [
      '{place}は {item}を かくして いた!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'そうびが 強く なった!',
    ],
    last: [
      '{place}で {item}を 手に入れた! もう これいじょうは ない。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'そうびが 強く なった!',
    ],
  },
  quiver: {
    plain: [
      '{place}で {item}を 手に入れた! これで ゆみが つかえる。',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'ゆみが つかえるように なった!',
    ],
  },
  standard: {
    plain: [
      '{item}は ずっと {place}に かくされて いた!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'アイテムを 手に入れた!',
    ],
  },
  giver: {
    plain: [
      '{item}は ずっと {place}が 持って いた!',
      '{place}の {item}だ!',
      '{item}を 手に入れた!',
      'アイテムを 手に入れた!',
    ],
  },
};

export { JAPANESE_FLAVOURS };
