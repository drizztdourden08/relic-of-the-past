/* @layer shared-game @kind types */
import type { Question, Speech } from '../../spoken-line';

interface GuideTexts {
  maidenGoOn: Speech;
  maidenTower: Speech;
  sageTest: Speech;
  sageTestAnywhere: Speech;
  sageTestPalace: Speech;
  sageThanks: Speech;
  sageDarkWorld: Speech;
  sagePearl: Speech;
  sageCave: Speech;
  tileTreasure: Speech;
  tilePearl: Speech;
  tileZelda: Speech;
  aginahBook: Speech;
  aginahPendants: Speech;
  aginahTrials: Speech;
  pedestalAwaits: Speech;
  pedestalStone: Speech;
  lastPendant: Speech;
  villageLegend: Question;
  oldManPearl: Speech;
  bullyPearl: Speech;
  stumpyFlute: Question;
  neighbourZora: Speech;
  gossipSwamp: Speech;
  gossipSwampSecret: Speech;
  gossipSwampOpen: Speech;
  fortuneTower: Speech;
}

type GuideTextKey = keyof GuideTexts;

export type { GuideTextKey, GuideTexts };
