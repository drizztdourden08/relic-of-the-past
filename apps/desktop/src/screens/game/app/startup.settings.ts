/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';

const meta: ScreenMeta = { title: msg('settings-startup:screen.title'), icon: 'house', order: 2, requiresProfile: false, keywords: ['startup', 'launch', 'profile', 'fullscreen', 'steam', 'save', 'load'] };

const sections: SectionDef[] = [
  {
    id: 'startup-launch',
    title: msg('settings-startup:section.launch.title'),
    items: [
      { key: 'startupProfile', label: msg('settings-startup:startup-profile.label'), description: msg('settings-startup:startup-profile.description'), keywords: 'startup profile launch last used' },
      { key: 'startupStartGame', label: msg('settings-startup:startup-start-game.label'), description: msg('settings-startup:startup-start-game.description'), keywords: 'startup start game skip hub launch' },
      { key: 'startupFullscreen', label: msg('settings-startup:startup-fullscreen.label'), description: msg('settings-startup:startup-fullscreen.description'), keywords: 'startup fullscreen window launch' },
    ],
  },
  {
    id: 'startup-load',
    title: msg('settings-startup:section.load.title'),
    items: [
      { key: 'startupLoad', label: msg('settings-startup:startup-load.label'), description: msg('settings-startup:startup-load.description'), keywords: 'startup load save state quick auto' },
      { key: 'startupQuickSlot', label: msg('settings-startup:startup-quick-slot.label'), description: msg('settings-startup:startup-quick-slot.description'), keywords: 'startup quick save slot' },
      { key: 'startupSaveName', label: msg('settings-startup:startup-save-name.label'), description: msg('settings-startup:startup-save-name.description'), keywords: 'startup manual save name' },
    ],
  },
];

export default sections;
export { meta };
