/* @layer renderer-app @kind logic */
import type { ReactNode } from 'react';
import type { GameSettings } from '@rotp/features';
import { renderAudioControl } from './audio/render-audio-control';
import { renderBugFixControl } from './bugfixes/render-bug-fix-control';
import { renderDisplayControl } from './display/render-display-control';
import { renderGameplayControl } from './gameplay/render-gameplay-control';
import { renderGbaControl } from './gba/render-gba-control';
import { renderGraphicsControl } from './graphics/render-graphics-control';
import { renderImprovementsControl } from './improvements/render-improvements-control';
import { renderHapticsControl } from './haptics/render-haptics-control';
import { renderHudControl } from './hud/render-hud-control';
import { renderContributingControl } from './contributing/render-contributing-control';
import { renderStartupControl } from './startup/render-startup-control';
import { renderNotificationsControl } from './notifications/render-notifications-control';
import { renderOriginalPictureControl } from './original-picture/render-original-picture-control';
import { renderOnlineControl } from './online/render-online-control';
import { isSettingDisabled } from './is-setting-disabled';
import type { SettingsPatch } from './settings-controls.type';

const renderSettingControl = (key: string, settings: GameSettings, onChange: SettingsPatch): ReactNode | null => {
  const ctx = { settings, onChange, disabled: isSettingDisabled(key, settings) };
  const renderers = [
    renderGbaControl, renderDisplayControl, renderGraphicsControl, renderImprovementsControl, renderOriginalPictureControl, renderGameplayControl, renderAudioControl,
    renderHudControl, renderHapticsControl, renderBugFixControl, renderOnlineControl,
    renderNotificationsControl, renderContributingControl, renderStartupControl,
  ];
  for (const render of renderers) {
    const control = render(key, ctx);
    if (control !== null && control !== undefined) return control;
  }
  return null;
};

export { renderSettingControl };
