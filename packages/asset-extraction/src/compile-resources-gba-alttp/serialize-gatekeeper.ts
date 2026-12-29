/* @layer shared-asset-extraction @kind logic */
import type { GbaPalaceGatekeeper } from '../sources/gba-alttp';

const wordBytes = (value: number): number[] => [value & 0xff, (value >>> 8) & 0xff];

const serializeGatekeeper = (gatekeeper: GbaPalaceGatekeeper): number[] => [
  gatekeeper.entityType,
  ...gatekeeper.properties,
  gatekeeper.xNudge,
  gatekeeper.price,
  gatekeeper.parts.length,
  ...[gatekeeper.offerText, gatekeeper.refuseText, gatekeeper.notHeroText, gatekeeper.heroText].flatMap(wordBytes),
  ...gatekeeper.parts.flatMap(part => [part.x & 0xff, part.y & 0xff, ...wordBytes(part.charFlags), part.size]),
];

export { serializeGatekeeper };
