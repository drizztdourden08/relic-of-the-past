/* @layer renderer-app @kind config */
import type { ScreenMeta, Section } from '@drizztdourden08/brock-react';

const meta: ScreenMeta = { title: 'Notifications', icon: 'bell', order: 5, keywords: ['notifications', 'toast', 'popup', 'checks', 'items', 'online'] };

const sections: Section[] = [
  {
    id: 'notifications',
    title: 'Notifications',
    items: [
      { key: 'notifications', label: 'Show', noDescription: true, keywords: 'notification toast popup check found item received sent hint connection join goal release collect death deathlink chat archipelago online mobile' },
    ],
  },
];

export default sections;
export { meta };
