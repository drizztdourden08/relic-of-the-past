/* @layer renderer-components @kind logic */
import columnsIcon from '@iconify-icons/lucide/columns';
import menuBookIcon from '@iconify-icons/lucide/book-open';
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import ringIcon from '@iconify-icons/lucide/circle-dashed';
import rowsIcon from '@iconify-icons/lucide/rows';
import layersIcon from '@iconify-icons/lucide/layers';
import gridIcon from '@iconify-icons/lucide/grid-3x3';
import layoutIcon from '@iconify-icons/lucide/layout';
import mapIcon from '@iconify-icons/lucide/map';
import moveHorizontalIcon from '@iconify-icons/lucide/move-horizontal';
import typeIcon from '@iconify-icons/lucide/type';
import circleDotIcon from '@iconify-icons/lucide/circle-dot';
import repeatIcon from '@iconify-icons/lucide/repeat';
import gitBranchIcon from '@iconify-icons/lucide/git-branch';
import gamepadIcon from '@iconify-icons/lucide/gamepad-2';
import gemIcon from '@iconify-icons/lucide/gem';
import zapIcon from '@iconify-icons/lucide/zap';
import sunMoonIcon from '@iconify-icons/lucide/sun-moon';
import timerIcon from '@iconify-icons/lucide/timer';
import {
  newButton, newClock, newContainer, newControls, newCountdown, newElement, newGrid, newMap, newOverlap, newRepeat, newRing, newSwitch, newText,
} from '../new-node';
import { menuIcon } from './menu-icon';
import { menuItems } from './menu-items';
import { partItems } from './part-items';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { MenuDeps, ToolbarGroup } from './toolbar-menus.type';

const containerItems = (deps: MenuDeps): MenuNode[] => ([
  { id: 'row', icon: menuIcon(columnsIcon), label: deps.t('hud-editing:toolbar.row'), onSelect: () => deps.insert(newContainer('row')) },
  { id: 'column', icon: menuIcon(rowsIcon), label: deps.t('hud-editing:toolbar.column'), onSelect: () => deps.insert(newContainer('column')) },
  { id: 'overlay', icon: menuIcon(layersIcon), label: deps.t('hud-editing:toolbar.overlay'), onSelect: () => deps.insert(newOverlap()) },
  { id: 'grid', icon: menuIcon(gridIcon), label: deps.t('hud-editing:toolbar.grid'), onSelect: () => deps.insert(newGrid()) },
  { id: 'ring', icon: menuIcon(ringIcon), label: deps.t('hud-editing:toolbar.ring'), onSelect: () => deps.insert(newRing()) },
]);

const dynamicsItems = (deps: MenuDeps): MenuNode[] => ([
  { id: 'text', icon: menuIcon(typeIcon), label: deps.t('hud-editing:toolbar.text'), onSelect: () => deps.insert(newText(deps.t('hud-editing:new.text'))) },
  { id: 'controls', icon: menuIcon(gamepadIcon), label: deps.t('hud-editing:toolbar.controls'), onSelect: () => deps.insert(newControls()) },
  { id: 'rupee', icon: menuIcon(gemIcon), label: deps.t('hud-editing:toolbar.rupee'), onSelect: () => deps.insert(newElement({ type: 'rupee' })) },
  { id: 'map', icon: menuIcon(mapIcon), label: deps.t('hud-editing:toolbar.map'), onSelect: () => deps.insert(newMap()) },
  { id: 'clock', icon: menuIcon(sunMoonIcon), label: deps.t('hud-editing:toolbar.clock'), onSelect: () => deps.insert(newClock()) },
  { id: 'button', icon: menuIcon(circleDotIcon), label: deps.t('hud-editing:toolbar.button'), onSelect: () => deps.insert(newButton()) },
  { id: 'repeat', icon: menuIcon(repeatIcon), label: deps.t('hud-editing:toolbar.repeat'), onSelect: () => deps.insert(newRepeat()) },
  { id: 'switch', icon: menuIcon(gitBranchIcon), label: deps.t('hud-editing:toolbar.switch'), onSelect: () => deps.insert(newSwitch()) },
  { id: 'countdown', icon: menuIcon(timerIcon), label: deps.t('hud-editing:toolbar.countdown'), onSelect: () => deps.insert(newCountdown()) },
]);

const buildToolbarGroups = (deps: MenuDeps): ToolbarGroup[] => [
  { key: 'container', icon: layoutIcon, label: deps.t('hud-editing:toolbar.container'), items: containerItems(deps) },
  {
    key: 'spacer',
    icon: moveHorizontalIcon,
    label: deps.t('hud-editing:toolbar.spacer'),
    items: [{
      id: 'spacer', icon: menuIcon(moveHorizontalIcon), label: deps.t('hud-editing:toolbar.spacer'), onSelect: () => deps.insert(newElement({ type: 'spacer' })),
    }],
  },
  { key: 'dynamics', icon: zapIcon, label: deps.t('hud-editing:toolbar.dynamics'), items: dynamicsItems(deps) },
  { key: 'menu', icon: menuBookIcon, label: deps.t('hud-editing:toolbar.menu'), items: menuItems(deps) },
  { key: 'parts', icon: puzzleIcon, label: deps.t('hud-editing:toolbar.parts'), items: partItems(deps) },
];

export { buildToolbarGroups };
