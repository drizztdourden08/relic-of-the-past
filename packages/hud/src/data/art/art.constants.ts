/* @layer shared-hud @kind data */
import artJson from '../../../data/art.json';
import type { HudArtPiece } from './art.type';

const HUD_ART: Readonly<Partial<Record<string, HudArtPiece>>> = artJson;
const ART_FOLDER = 'art/';

export { ART_FOLDER, HUD_ART };
