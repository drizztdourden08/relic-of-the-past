/* @layer electron-main @kind logic */
import type { App, WebContents } from 'electron';
import { isMutedLaunch } from '../automation/is-muted-launch';

const muteForGood = (contents: WebContents): void => {
  contents.setAudioMuted(true);
  contents.setAudioMuted = () => undefined;
};

const keepMuted = (app: App): void => {
  if (!isMutedLaunch()) return;
  app.on('web-contents-created', (_event, contents) => muteForGood(contents));
};

export { keepMuted };
