/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';

const meta: ScreenMeta = { title: msg('settings-notifications:screen.title'), icon: 'bell', order: 5, keywords: ['notifications', 'toast', 'popup', 'checks', 'items', 'online'] };

const sections: SectionDef[] = [
  {
    id: 'notifications',
    title: msg('settings-notifications:section.notifications.title'),
    items: [
      { key: 'notifications', label: msg('settings-notifications:notifications.label'), noDescription: true, keywords: 'notification toast popup check found item received sent hint connection join goal release collect death deathlink chat archipelago online mobile' },
    ],
  },
];

export default sections;
export { meta };
