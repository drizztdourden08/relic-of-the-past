/* @layer shared-hud @kind constants */
import touchJson from '../../data/controllers/touch.json';

const { readable: READABLE_UNIT, largest: LARGEST_ZOOM, gap: BLOCK_GAP } = touchJson.onScreen;

const SIDE_SHARE = 1 / 3;
const INSIDE_SHARE = 0.9;
const BADGE_SHARE = 0.8;
const ITEM_SHARE = 0.72;
const WORD_SHARE = 1.65;

export { BADGE_SHARE, BLOCK_GAP, INSIDE_SHARE, ITEM_SHARE, LARGEST_ZOOM, READABLE_UNIT, SIDE_SHARE, WORD_SHARE };
