/* @layer renderer-components @kind constants */
import batteryIcon from '@iconify-icons/lucide/battery-medium';
import bookIcon from '@iconify-icons/lucide/book-open';
import cameraIcon from '@iconify-icons/lucide/camera';
import gamepadIcon from '@iconify-icons/lucide/gamepad-2';
import keyboardIcon from '@iconify-icons/lucide/keyboard';
import listIcon from '@iconify-icons/lucide/list';
import personIcon from '@iconify-icons/lucide/person-standing';
import splineIcon from '@iconify-icons/lucide/spline';
import typeIcon from '@iconify-icons/lucide/type';
import { newBar, newElement, newFilling, newHints, newListRepeat, newText } from '../new-node';
import type { MenuPiece } from './menu-items.type';

const LINK_COLOR = '#ffffff';

const MENU_PIECES: readonly MenuPiece[] = [
  {
    id: 'page', icon: bookIcon, label: 'hud-editing:toolbar.page', hint: 'hud-editing:toolbar.page.hint',
    make: () => newFilling({ type: 'page' }),
  },
  {
    id: 'list', icon: listIcon, label: 'hud-editing:toolbar.list', hint: 'hud-editing:toolbar.list.hint',
    make: () => newListRepeat('items'),
  },
  {
    id: 'hints', icon: keyboardIcon, label: 'hud-editing:toolbar.hints', hint: 'hud-editing:toolbar.hints.hint',
    make: newHints,
  },
  {
    id: 'focus-name', icon: typeIcon, label: 'hud-editing:toolbar.focus-name', hint: 'hud-editing:toolbar.focus-name.hint',
    make: () => newText('{focus.name}'),
  },
  {
    id: 'link', icon: splineIcon, label: 'hud-editing:toolbar.link', hint: 'hud-editing:toolbar.link.hint',
    make: () => newElement({ type: 'link', from: '', to: '', color: LINK_COLOR, width: 2 }),
  },
  {
    id: 'bar', icon: batteryIcon, label: 'hud-editing:toolbar.bar', hint: 'hud-editing:toolbar.bar.hint',
    make: newBar,
  },
  {
    id: 'hero', icon: personIcon, label: 'hud-editing:toolbar.hero', hint: 'hud-editing:toolbar.hero.hint',
    make: () => newElement({ type: 'hero', place: 'here', zoom: 3 }),
  },
  {
    id: 'snapshot', icon: cameraIcon, label: 'hud-editing:toolbar.snapshot', hint: 'hud-editing:toolbar.snapshot.hint',
    make: () => newFilling({ type: 'snapshot' }),
  },
  {
    id: 'controller', icon: gamepadIcon, label: 'hud-editing:toolbar.controller', hint: 'hud-editing:toolbar.controller.hint',
    make: () => newElement({ type: 'controller', color: LINK_COLOR }),
  },
];

export { MENU_PIECES };
