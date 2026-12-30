/* @layer renderer-lib @kind logic */
import { PAGE_PATH, PAGE_READY } from '@app/race-setup/race-setup.constants';

const openSetupPage = (): Promise<{ port: MessagePort; close: () => void }> => new Promise((resolve) => {
  const frame = document.createElement('iframe');
  const { port1, port2 } = new MessageChannel();
  const close = (): void => {
    window.removeEventListener('message', greet);
    port1.close();
    frame.remove();
  };
  const greet = ({ source, data }: MessageEvent<unknown>): void => {
    if (source === null || source !== frame.contentWindow || data !== PAGE_READY) return;
    window.removeEventListener('message', greet);
    frame.contentWindow.postMessage(null, '*', [port2]);
    resolve({ port: port1, close });
  };
  window.addEventListener('message', greet);
  frame.hidden = true;
  frame.src = new URL(PAGE_PATH, window.location.href).href;
  document.body.append(frame);
});

export { openSetupPage };
