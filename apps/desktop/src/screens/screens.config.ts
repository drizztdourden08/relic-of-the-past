/* @layer renderer-app @kind config */
import { defineScreens } from '@drizztdourden08/brock-react';

export default defineScreens({
  buckets: [
    {
      id: 'game',
      title: { key: 'views-mobile-shell:menu.game' },
      icon: 'gamepad-2',
      menu: 'entry',
      groups: [
        { id: 'video', label: { key: 'data-manager:settings-sections.title.video' } },
        { id: 'gameplay', label: { key: 'data-manager:settings-sections.title.gameplay' } },
        { id: 'extras', label: { key: 'data-manager:settings-sections.title.extras' } },
        { id: 'app', label: { key: 'data-manager:settings-sections.title.app' } },
      ],
    },
    {
      id: 'data',
      title: { key: 'views-data-home:hero.eyebrow' },
      icon: 'archive',
      menu: 'submenu',
      requiresProfile: false,
      groups: [
        { id: 'library', label: { key: 'views-data-home:library.label' } },
        { id: 'studios', label: { key: 'views-data-home:studios.label' } },
      ],
    },
    {
      id: 'store',
      title: { key: 'compounds:hookshop-chip.label' },
      icon: 'package',
      menu: 'entry',
      groups: [
        { id: 'catalogue', label: { key: 'views-store:screen.group.catalogue' } },
        { id: 'mine', label: { key: 'views-store:screen.group.mine' } },
      ],
    },
  ],
  home: 'game',
  settings: { bucket: 'game', page: 'picture' },
});
