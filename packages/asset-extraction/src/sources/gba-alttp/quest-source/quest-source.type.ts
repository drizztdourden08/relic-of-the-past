/* @layer shared-asset-extraction @kind types */
interface GbaSpritePart {
  x: number;
  y: number;
  charFlags: number;
  size: number;
}

interface GbaPalaceGatekeeper {
  entityType: number;
  properties: number[];
  xNudge: number;
  price: number;
  offerText: number;
  refuseText: number;
  notHeroText: number;
  heroText: number;
  parts: GbaSpritePart[];
}

interface GbaRiddleQuest {
  riddleTexts: number[];
  catchTypes: number[];
  promptTexts: number[];
}

export type { GbaPalaceGatekeeper, GbaRiddleQuest, GbaSpritePart };
