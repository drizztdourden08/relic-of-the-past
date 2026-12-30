/* @layer shared-game @kind types */
import type { CapacityFamilyId } from '@rotp/game-data';
import type { ShopBottleContent, ShopCountedCurrency } from '../../world/shops/shop-price.type';

type Lines = readonly string[];

type Exactly4 = readonly [string, string, string, string];

interface PluralForms {
  one?: string;
  few?: string;
  many?: string;
  other: string;
}

interface LabelTexts {
  counted: string;
  tier: string;
  heartPiece: string;
  wholeHeart: string;
  triforceGoal: string;
}

interface PlayerTexts {
  online: Lines;
  sentItem: string;
  sentAlone: string;
}

interface ArrivalTexts extends PlayerTexts {
  delivered: Lines;
  fromServer: Lines;
  junk: Lines;
  money: Lines;
  trap: Lines;
  progressive: Lines;
  hidden: PlayerTexts;
}

interface PlainFlavour { plain: Lines }

interface ClosingFlavour extends PlainFlavour { last: Lines }

interface SeriesFlavour extends ClosingFlavour { first: Lines }

interface FlavourTexts {
  'small-key': SeriesFlavour;
  'dungeon-item': PlainFlavour;
  'heart-piece': ClosingFlavour;
  'heart-container': ClosingFlavour;
  bottle: ClosingFlavour;
  'filled-bottle': ClosingFlavour;
  crystal: ClosingFlavour;
  pendant: ClosingFlavour;
  triforce: PlainFlavour;
  progressive: ClosingFlavour;
  quiver: PlainFlavour;
  standard: PlainFlavour;
  giver: PlainFlavour;
}

interface CapacityTexts {
  climb: Readonly<Record<CapacityFamilyId, string>>;
  tiers: PluralForms;
  atCeiling: string;
  belowCeiling: string;
  climbOnly: string;
  meterLevels: Exactly4;
}

interface PondTexts {
  freeToss: Lines;
  paidToss: Lines;
  consolation: Lines;
  awardMore: Lines;
  awardLast: Lines;
  closed: Lines;
  wishAward: Lines;
  wishClosed: Lines;
}

interface FreeGiftTexts {
  ask: Lines;
  prompt: Lines;
  yes: string;
  award: Lines;
}

interface DemandTexts {
  amounts: Readonly<Record<ShopCountedCurrency, PluralForms>>;
  bottles: Readonly<Record<ShopBottleContent, PluralForms>>;
  pronoun: PluralForms | null;
  free: FreeGiftTexts;
  itemAsk: Lines;
  itemPrompt: Lines;
  itemRefuse: Lines;
  itemAward: Lines;
  goodsAsk: Lines;
  amountPrompt: Lines;
  bottlePrompt: Lines;
  goodsRefuse: Lines;
  goodsAward: Lines;
  closingMore: string;
  closingLast: string;
  yes: string;
  show: string;
  no: string;
}

interface NameTexts {
  restock: Exactly4;
  inDungeon: string;
  upgrades: Readonly<Record<CapacityFamilyId, string>>;
}

interface ReceiptTexts {
  labels: LabelTexts;
  arrivals: ArrivalTexts;
  flavours: FlavourTexts;
  capacity: CapacityTexts;
  pond: PondTexts;
  demand: DemandTexts;
  names?: NameTexts;
}

interface TranslatedTexts extends ReceiptTexts { names: NameTexts }

export type { FlavourTexts, Lines, NameTexts, PluralForms, ReceiptTexts, TranslatedTexts };
