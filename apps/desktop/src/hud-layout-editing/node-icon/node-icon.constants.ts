/* @layer renderer-components @kind constants */
import appWindowIcon from '@iconify-icons/lucide/app-window';
import batteryIcon from '@iconify-icons/lucide/battery-medium';
import cameraIcon from '@iconify-icons/lucide/camera';
import circleDotIcon from '@iconify-icons/lucide/circle-dot';
import columnsIcon from '@iconify-icons/lucide/columns';
import gamepadIcon from '@iconify-icons/lucide/gamepad-2';
import gemIcon from '@iconify-icons/lucide/gem';
import gitBranchIcon from '@iconify-icons/lucide/git-branch';
import gridIcon from '@iconify-icons/lucide/grid-3x3';
import heartIcon from '@iconify-icons/lucide/heart';
import imageIcon from '@iconify-icons/lucide/image';
import layersIcon from '@iconify-icons/lucide/layers';
import mapIcon from '@iconify-icons/lucide/map';
import moveHorizontalIcon from '@iconify-icons/lucide/move-horizontal';
import orbitIcon from '@iconify-icons/lucide/orbit';
import personIcon from '@iconify-icons/lucide/person-standing';
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import repeatIcon from '@iconify-icons/lucide/repeat';
import rowsIcon from '@iconify-icons/lucide/rows';
import splineIcon from '@iconify-icons/lucide/spline';
import squareDotIcon from '@iconify-icons/lucide/square-dot';
import sunMoonIcon from '@iconify-icons/lucide/sun-moon';
import timerIcon from '@iconify-icons/lucide/timer';
import typeIcon from '@iconify-icons/lucide/type';
import type { IconifyIcon } from '@iconify/types';

const NODE_ICONS: Readonly<Record<string, IconifyIcon>> = {
  row: columnsIcon,
  column: rowsIcon,
  grid: gridIcon,
  overlay: layersIcon,
  ring: orbitIcon,
  text: typeIcon,
  button: circleDotIcon,
  repeat: repeatIcon,
  switch: gitBranchIcon,
  countdown: timerIcon,
  spacer: moveHorizontalIcon,
  sprite: imageIcon,
  glyph: gamepadIcon,
  slot: squareDotIcon,
  shape: heartIcon,
  page: appWindowIcon,
  link: splineIcon,
  bar: batteryIcon,
  hero: personIcon,
  snapshot: cameraIcon,
  controller: gamepadIcon,
  controls: gamepadIcon,
  rupee: gemIcon,
  map: mapIcon,
  'map-sign': mapIcon,
  clock: sunMoonIcon,
  part: puzzleIcon,
};

export { NODE_ICONS };
