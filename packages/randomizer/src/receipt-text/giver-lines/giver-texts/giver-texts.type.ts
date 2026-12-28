/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';

type GiverSpeech = readonly Lines[];

interface GiverQuestion {
  ask: Lines;
  prompt: Lines;
  yes: string;
  no: string;
}

interface GiverTexts {
  uncle: GiverSpeech;
  zoraGreets: GiverQuestion;
  zoraPrice: GiverQuestion;
  zoraSells: GiverSpeech;
  sickKid: GiverSpeech;
  oldMan: GiverSpeech;
  stumpy: GiverSpeech;
  mazeRace: GiverSpeech;
  merchantOffers: GiverQuestion;
  merchantSoldOut: GiverSpeech;
  smithsOffer: GiverQuestion;
  smithsAskAgain: GiverQuestion;
  smithsDone: GiverSpeech;
  generousGuy: GiverSpeech;
  capeSign: GiverSpeech;
  tablet: GiverSpeech;
  bombShop: GiverSpeech;
  bombShopWithSuperBomb: GiverSpeech;
}

type GiverTextKey = keyof GiverTexts;

export type { GiverQuestion, GiverSpeech, GiverTextKey, GiverTexts };
