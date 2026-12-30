/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MenuEntryDef } from '@drizztdourden08/brock-react';
import { swapPicture } from '@app/game/picture-swap';
import { useSaveOverlayStore } from '@app/stores/save-overlay-store';
import { useStreamViewsStore } from '@app/stores/stream-views-store';

const ROTP_MENU: MenuEntryDef[] = [
  { key: 'save-states', label: msg('views-game-layer:menu.save-states'), description: msg('views-game-layer:menu.save-states-description'), onClick: () => useSaveOverlayStore.getState().toggle() },
  { key: 'original-picture', icon: 'arrow-left-right', label: msg('views-game-layer:menu.original-picture'), description: msg('views-game-layer:menu.original-picture-description'), onClick: swapPicture },
  {
    key: 'stream-views',
    section: 'widgets',
    icon: 'radio',
    label: msg('stream-views:menu.label'),
    description: msg('stream-views:menu.description'),
    useChecked: () => useStreamViewsStore((state) => state.enabled),
    onClick: () => useStreamViewsStore.getState().toggle(),
  },
  { key: 'stream-views-setup', section: 'widgets', icon: 'sliders-horizontal', label: msg('stream-views:menu.setup'), screen: 'stream-views' },
];

export { ROTP_MENU };
