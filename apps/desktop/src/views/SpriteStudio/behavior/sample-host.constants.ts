/* @layer renderer-components @kind constants */
import type { StudioBuilding } from '../SpriteStudio.type';

const SAMPLE_COLORS: readonly string[] = [
  '#f8f0d8', '#e8c860', '#c88830', '#904818', '#582808', '#f8a8a0', '#d85048', '#901828',
  '#a8d8f8', '#4890d8', '#204890', '#b8e890', '#58a838', '#205818', '#181018',
];

const SAMPLE_BUILDINGS: readonly StudioBuilding[] = [
  { id: 'patch-sanctuary-doorway', name: 'Sanctuary doorway', screens: ['screen-103'] },
];

const SAMPLE_AUTHOR = 'Sample author';

const SAMPLE_LICENSE = 'CC BY 4.0';

export { SAMPLE_AUTHOR, SAMPLE_BUILDINGS, SAMPLE_COLORS, SAMPLE_LICENSE };
