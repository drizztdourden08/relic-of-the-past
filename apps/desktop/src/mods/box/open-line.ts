/* @layer renderer-app @kind logic */
import type { BoxBoot, BoxLine, FromBox } from './box.type';

const openLine = (frame: HTMLIFrameElement, boot: BoxBoot, hear: (message: FromBox) => void): BoxLine => {
  const { port1, port2 } = new MessageChannel();
  port1.onmessage = ({ data }: MessageEvent<FromBox>) => hear(data);
  frame.contentWindow?.postMessage(boot, '*', [port2]);
  return { tell: (note) => port1.postMessage(note), close: () => port1.close() };
};

export { openLine };
