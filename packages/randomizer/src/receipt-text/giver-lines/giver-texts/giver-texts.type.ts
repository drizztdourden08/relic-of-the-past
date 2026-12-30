/* @layer shared-game @kind types */
import type { Question, Speech } from '../../spoken-line';

interface GiverTexts {
  uncle: Speech;
  zoraGreets: Question;
  zoraPrice: Question;
  zoraFree: Question;
  zoraSells: Speech;
  sickKid: Speech;
  oldMan: Speech;
  stumpy: Speech;
  mazeStart: Speech;
  mazeRace: Speech;
  merchantOffers: Question;
  merchantFree: Question;
  merchantSoldOut: Speech;
  smithsWelcome: Question;
  smithsAlone: Speech;
  smithsTogether: Speech;
  smithsOffer: Question;
  smithsAskAgain: Question;
  smithsDone: Speech;
  generousGuy: Speech;
  capeSign: Speech;
  tablet: Speech;
  bombShop: Speech;
  bombShopWithSuperBomb: Speech;
}

type GiverTextKey = keyof GiverTexts;

export type { GiverTextKey, GiverTexts };
