/* @layer renderer-app @kind config */
import type { ScreenMeta, Section } from '@drizztdourden08/brock-react';
import { isOnlineExperimental } from '@app/shell/show-rules';

const meta: ScreenMeta = { title: 'Online', icon: 'globe', order: 3, when: isOnlineExperimental, keywords: ['online', 'archipelago', 'multiworld', 'deathlink'] };

const online: Section[] = [
  {
    id: 'online-session',
    title: 'Session',
    items: [
      { key: 'session.deathLink', label: 'DeathLink', description: 'Dying takes down the other DeathLink players, and their deaths take you down.', hint: 'The session reconnects to apply it.', keywords: 'deathlink death link die archipelago' },
      { key: 'session.trackOtherPlayers', label: 'Track Other Players', description: "Follow the other players' checks on the Network page.", hint: 'The session reconnects to apply it.', keywords: 'track other players checks tracker archipelago' },
    ],
  },
];

const sections = (): Section[] => online;

export default sections;
export { meta };
