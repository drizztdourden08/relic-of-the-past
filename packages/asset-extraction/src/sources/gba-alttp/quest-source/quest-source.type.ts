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

interface GbaSpriteTile {
  tile: number;
  snes4bpp: Buffer;
}

interface GbaSwordTechnique {
  graphics: number[];
  learnedText: number;
}

interface GbaLumberjack {
  entityType: number;
  room: number;
  properties: number[];
  xNudge: number;
  catchCooldown: number;
  basketCarrier: number;
  techniqueCarrier: number;
  carvingRiddles: number[];
  technique: GbaSwordTechnique;
  texts: number[];
  parts: GbaSpritePart[];
  tiles: GbaSpriteTile[];
  basketPicture: Buffer;
}

interface GbaHurricaneSpin {
  climbLast: number;
  chimeCount: number;
  sparkleMask: number;
  releaseAbove: number;
  firstStep: number;
  lastStep: number;
  restartStep: number;
  swordFrames: number;
  magicCosts: number[];
  pushes: number[];
  speeds: number[];
  slowSpeeds: number[];
}

interface GbaQuestRoom {
  room: number;
  sortMode: number;
  hostedTypes: number[];
  records: Buffer[];
}

interface GbaCarvingPicture {
  palette: number;
  parts: GbaSpritePart[];
  tiles: GbaSpriteTile[];
}

interface GbaCarvings {
  room: number;
  properties: number[];
  aboveRiddles: number[];
  offsets: { x: number; y: number }[];
  woodPalette: number;
  woodFirstColour: number;
  woodColours: number[];
  pictures: GbaCarvingPicture[];
}

interface GbaBasketPanel {
  colours: Buffer;
  pictures: Buffer[];
}

interface GbaTileSheet {
  firstTile: number;
  data: Uint8Array;
}

export type {
  GbaBasketPanel, GbaCarvingPicture, GbaCarvings, GbaHurricaneSpin, GbaLumberjack, GbaPalaceGatekeeper, GbaQuestRoom, GbaRiddleQuest,
  GbaSpritePart, GbaSpriteTile, GbaSwordTechnique, GbaTileSheet,
};
