/* @layer shared-game @kind data */
import { JAPANESE_FLAVOURS } from './japanese-flavours.constants';
import type { TranslatedTexts } from './receipt-texts.type';

const JAPANESE_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item} 全{total}こ中{ordinal}こめ',
    tier: '{item} 全{total}だん中{ordinal}だんめ',
    heartPiece: '{item} 4こ中{step}こめ 全{total}こ中{ordinal}こめ',
    wholeHeart: '{item} 4こそろった 全{total}こ中{ordinal}こめ',
    triforceGoal: '{item} 必要{required}こ中{ordinal}こめ 全{total}こ',
  },
  arrivals: {
    delivered: [
      '{place}から {item}が とどいた! 箱は いらない。',
      '{place}から {item}が とどいた!',
      '{item}が とどいた!',
      'アイテムが とどいた!',
    ],
    fromServer: ['サーバーから {item}が とどいた!', 'サーバーから アイテムが とどいた!'],
    online: [
      '{player}が べつの 世界で {item}を 見つけて くれた!',
      '{player}から {item}が とどいた!',
      'べつの 世界から {item}が とどいた!',
      'べつの 世界から アイテムが とどいた!',
    ],
    junk: ['{item}だ。 運は ときに きびしい。', '運は ときに きびしい。'],
    money: ['{item}だ。 サイフが うるおった!', 'サイフが うるおった!'],
    trap: ['わなだった! {item}だ。', 'わなだった!'],
    progressive: ['{item}が まえより 強く なった!', 'そうびが 強く なった!'],
    sentItem: '{player}に {item}を おくった!',
    sentAlone: '{player}に おくった!',
    hidden: {
      online: [
        'ほかの プレイヤーが べつの 世界で {item}を 見つけて くれた!',
        'ほかの プレイヤーから {item}が とどいた!',
        'べつの 世界から {item}が とどいた!',
        'べつの 世界から アイテムが とどいた!',
      ],
      sentItem: 'ほかの プレイヤーに {item}を おくった!',
      sentAlone: 'ほかの プレイヤーに おくった!',
    },
  },
  flavours: JAPANESE_FLAVOURS,
  capacity: {
    climb: {
      explosives: '[バクダン]を もっと 持てる。 {from} > {to}こ',
      projectiles: '[矢]を もっと 持てる。 {from} > {to}本',
      meter: '[魔力]が 長もちする。 {from} > {to}',
      wallet: '[さいふ]に もっと 入る。 {from} > {to}ルピー',
    },
    tiers: { other: '{count}だんかい' },
    atCeiling: '{climb} これで さいだいだ。',
    belowCeiling: '{climb} さいだいは {max}だ。',
    climbOnly: '{climb}',
    meterLevels: ['なし', 'ふつう', 'はんぶん', '4ぶんの1'],
  },
  pond: {
    freeToss: ['こんどは ただで いいですよ。 水の中へ どうぞ。', 'こんどは ただです。'],
    paidToss: ['1かい {rupees}です。 水の中へ どうぞ。', '1かい {rupees}です。'],
    consolation: [
      'こんどは 何も 出ませんでした。 {rupees}を おかえしします。',
      'ざんねんでした。 {rupees}を おかえしします。',
      '{rupees}を おかえしします。',
    ],
    awardMore: [
      'あなたの 願いを かなえましょう。 水の中には まだ おくりものが あります。',
      'あなたの 願いを かなえましょう。 まだ 何か あります。',
      '願いは かないました。 まだ 何か あります。',
    ],
    awardLast: [
      'あなたの 願いを かなえましょう。 これが さいごの おくりものです。',
      'あなたの 願いを かなえましょう。 もう 何も ありません。',
      '願いは かないました。 もう 何も ありません。',
    ],
    closed: ['さしあげる ものは もう ありません。 ルピーは だいじに。', 'さしあげる ものは もう ありません。'],
    wishAward: [
      '何も 投げなくて いいのです。 あなたへの おくりものが あります。',
      'あなたへの おくりものが あります。',
    ],
    wishClosed: ['すべて さしあげました。 もう 何も のこって いません。', 'さしあげる ものは もう ありません。'],
  },
  demand: {
    amounts: {
      rupees: { other: '{count}ルピー' },
      arrows: { other: '矢{count}本' },
      bombs: { other: 'バクダン{count}こ' },
      hearts: { other: 'ハート{count}こ' },
    },
    bottles: {
      'red-potion': { other: 'あかいくすりの ビン{count}本' },
      'green-potion': { other: 'みどりのくすりの ビン{count}本' },
      'blue-potion': { other: '青いくすりの ビン{count}本' },
      fairy: { other: 'ようせいの ビン{count}本' },
      bee: { other: 'ハチの ビン{count}本' },
    },
    pronoun: null,
    free: {
      ask: ['おくりものが あります。 これは ただです。', 'これは ただです。'],
      prompt: ['うけとりますか?'],
      yes: 'うけとる',
      award: ['この おくりものを どうぞ。'],
    },
    itemAsk: [
      'おくりものが あります。 まず {item}を 見せて ください。 すぐに おかえしします。',
      'まず {item}を 見せて ください。 すぐに おかえしします。',
      '{item}を 見せて ください。',
      'もちものを 見せて ください。',
    ],
    itemPrompt: ['{item}を 見せますか?', '見せますか?'],
    itemRefuse: [
      '{item}が ありませんね。 手に入れたら また 来て ください。',
      '{item}が ありませんね。',
      'もちものが たりませんね。',
    ],
    itemAward: [
      '{item}を おかえしします。 おくりものも どうぞ。{closing}',
      '{item}と おくりものを どうぞ。{closing}',
      'おくりものを どうぞ。',
    ],
    goodsAsk: [
      'おくりものが あります。 まず {want}を 投げて ください。',
      '{want}を 投げて ください。',
      '{want}が 必要です。',
    ],
    amountPrompt: ['{want}を 投げますか?', '投げますか?'],
    bottlePrompt: ['投げますか?'],
    goodsRefuse: ['{want}が ありませんね。 あとで また 来て ください。', '{want}が 必要です。'],
    goodsAward: ['ささげものを うけとりました。 この おくりものを どうぞ。', 'ささげものを うけとりました。'],
    closingMore: 'まだ 何か あります。',
    closingLast: 'もう 何も ありません。',
    yes: '投げる',
    show: '見せる',
    no: 'やめておく',
  },
  names: {
    restock: ['{place} 2かいめ', '{place} 3かいめ', '{place} 4かいめ', '{place} 5かいめ'],
    inDungeon: '{area} {place}',
    upgrades: {
      explosives: 'バクダンようりょう {tiers}アップ',
      projectiles: '矢ようりょう {tiers}アップ',
      meter: '魔力ようりょう {tiers}アップ',
      wallet: 'さいふ {tiers}アップ',
    },
  },
};

export { JAPANESE_TEXTS };
