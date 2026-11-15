/* @layer renderer-app @kind config */
import type { ScreenMeta, Section } from '@drizztdourden08/brock-react';

const meta: ScreenMeta = { title: 'Startup', icon: 'house', order: 2, requiresProfile: false, keywords: ['startup', 'launch', 'profile', 'fullscreen', 'steam', 'save', 'load'] };

const sections: Section[] = [
  {
    id: 'startup-launch',
    title: 'Launch',
    items: [
      { key: 'startupProfile', label: 'Profile at startup', description: 'The profile the app opens on.', keywords: 'startup profile launch last used' },
      { key: 'startupStartGame', label: 'Start in the game', description: 'Skip the hub and start the game right away.', keywords: 'startup start game skip hub launch' },
      { key: 'startupFullscreen', label: 'Fullscreen on start', description: 'Open in fullscreen.', keywords: 'startup fullscreen window launch' },
    ],
  },
  {
    id: 'startup-load',
    title: 'Load at startup',
    items: [
      { key: 'startupLoad', label: 'Load at startup', description: 'A save to load once the game starts.', keywords: 'startup load save state quick auto' },
      { key: 'startupQuickSlot', label: 'Quick save', description: 'The quick save slot to load.', keywords: 'startup quick save slot' },
      { key: 'startupSaveName', label: 'Save name', description: 'The manual save to load.', keywords: 'startup manual save name' },
    ],
  },
];

export default sections;
export { meta };
