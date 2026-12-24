/* @layer renderer-components @kind constants */
import { FACING_LABELS, GROUP_LABELS, labelFor } from '@rotp/game-data';
import type { GloveLevel, OutfitId } from '@rotp/game-data';
import type { ViewerLabels } from '../character/compounds/SpriteSheetViewer';

const OUTFITS: Record<OutfitId, string> = { green: 'Green', blue: 'Blue', red: 'Red', bunny: 'Bunny' };
const GLOVES: Record<GloveLevel, string> = { 0: 'None', 1: 'Power', 2: 'Titan' };

const ENGLISH_CHARACTER_WORDS: ViewerLabels = {
  viewState: 'One state',
  viewContact: 'All states',
  viewSheet: 'Tile sheet',
  play: 'Play',
  pause: 'Pause',
  step: 'Step',
  fpsAria: 'Frames per second',
  fps: (fps) => `${fps} fps`,
  zoomAria: 'Zoom',
  zoom: (zoom) => `Zoom ${zoom}x`,
  allFacings: 'All facings',
  noFacingVariation: 'no facing variation',
  bodyOnly: 'Body only. The blade, shield and held items are drawn from other graphics the engine '
    + 'stages separately, so no sprite sheet can supply them.',
  wearing: 'Wearing',
  gloves: 'Gloves',
  stateName: (action) => labelFor(action).label,
  groupName: (group) => GROUP_LABELS[group],
  facingName: (facing) => FACING_LABELS[facing],
  frameCount: (count) => `${count} fr`,
  actionId: (hex) => `action 0x${hex}`,
  filterStates: (count) => `Filter ${count} states...`,
  sheetSize: (cols, rows, width, height) => `${cols} x ${rows} tiles · ${width} x ${height} px`,
  outfitName: (outfit) => OUTFITS[outfit],
  gloveName: (gloves) => GLOVES[gloves],
};

export { ENGLISH_CHARACTER_WORDS };
