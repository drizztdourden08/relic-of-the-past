/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';
import { isOnlineExperimental } from '@app/shell/show-rules';

const meta: ScreenMeta = { title: msg('settings-online:screen.title'), icon: 'globe', order: 3, when: isOnlineExperimental, keywords: ['online', 'archipelago', 'multiworld', 'deathlink'] };

const online: SectionDef[] = [
  {
    id: 'online-session',
    title: msg('settings-online:section.online-session.title'),
    items: [
      { key: 'session.deathLink', label: msg('settings-online:session.death-link.label'), description: msg('settings-online:session.death-link.description'), hint: msg('settings-online:session.death-link.hint'), keywords: 'deathlink death link die archipelago' },
      { key: 'session.trackOtherPlayers', label: msg('settings-online:session.track-other-players.label'), description: msg('settings-online:session.track-other-players.description'), hint: msg('settings-online:session.track-other-players.hint'), keywords: 'track other players checks tracker archipelago' },
    ],
  },
];

const sections = (): SectionDef[] => online;

export default sections;
export { meta };
