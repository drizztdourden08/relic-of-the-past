/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';

type GuideSpeech = readonly Lines[];

interface GuideTexts {
  maidenGoOn: GuideSpeech;
  maidenTower: GuideSpeech;
  sageTest: GuideSpeech;
  sageTestAnywhere: GuideSpeech;
  sageTestPalace: GuideSpeech;
  sageThanks: GuideSpeech;
  sageDarkWorld: GuideSpeech;
  sagePearl: GuideSpeech;
  sageCave: GuideSpeech;
  tileTreasure: GuideSpeech;
  tilePearl: GuideSpeech;
  tileZelda: GuideSpeech;
}

type GuideTextKey = keyof GuideTexts;

export type { GuideTextKey, GuideTexts };
