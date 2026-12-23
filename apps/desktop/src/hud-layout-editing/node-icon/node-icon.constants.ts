/* @layer renderer-components @kind constants */
import columnsIcon from '@iconify-icons/lucide/columns';
import rowsIcon from '@iconify-icons/lucide/rows';
import gridIcon from '@iconify-icons/lucide/grid-3x3';
import layersIcon from '@iconify-icons/lucide/layers';
import typeIcon from '@iconify-icons/lucide/type';
import circleDotIcon from '@iconify-icons/lucide/circle-dot';
import repeatIcon from '@iconify-icons/lucide/repeat';
import gitBranchIcon from '@iconify-icons/lucide/git-branch';
import timerIcon from '@iconify-icons/lucide/timer';
import moveHorizontalIcon from '@iconify-icons/lucide/move-horizontal';
import imageIcon from '@iconify-icons/lucide/image';
import gamepadIcon from '@iconify-icons/lucide/gamepad-2';
import squareDotIcon from '@iconify-icons/lucide/square-dot';
import heartIcon from '@iconify-icons/lucide/heart';
import type { IconifyIcon } from '@iconify/types';

const NODE_ICONS: Readonly<Record<string, IconifyIcon>> = {
  row: columnsIcon,
  column: rowsIcon,
  grid: gridIcon,
  overlay: layersIcon,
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
};

export { NODE_ICONS };
