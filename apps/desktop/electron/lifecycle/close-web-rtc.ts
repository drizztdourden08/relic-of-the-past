/* @layer electron-main @kind logic */
import type { App } from 'electron';

const closeWebRtc = (app: App): void => {
  app.on('web-contents-created', (_event, contents) => contents.setWebRTCIPHandlingPolicy('disable_non_proxied_udp'));
};

export { closeWebRtc };
