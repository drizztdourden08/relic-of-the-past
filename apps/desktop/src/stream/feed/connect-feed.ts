/* @layer renderer-app @kind logic */
import { RETRY_MS } from '../stream.constants';
import type { FeedHandlers } from '../stream.type';

const connectFeed = ({ url, onText, onBinary, onLive }: FeedHandlers): (() => void) => {
  const state = { socket: null as WebSocket | null, wait: RETRY_MS.first as number, timer: 0, stopped: false };

  const connect = (): void => {
    const socket = new WebSocket(url);
    socket.binaryType = 'arraybuffer';
    state.socket = socket;
    socket.onopen = () => {
      state.wait = RETRY_MS.first;
      onLive(true);
    };
    socket.onmessage = ({ data }) => (typeof data === 'string' ? onText(data) : onBinary(data as ArrayBuffer));
    socket.onclose = () => {
      if (state.stopped) return;
      onLive(false);
      state.timer = window.setTimeout(connect, state.wait);
      state.wait = Math.min(RETRY_MS.most, state.wait * 2);
    };
  };

  connect();

  return () => {
    state.stopped = true;
    window.clearTimeout(state.timer);
    state.socket?.close();
  };
};

export { connectFeed };
