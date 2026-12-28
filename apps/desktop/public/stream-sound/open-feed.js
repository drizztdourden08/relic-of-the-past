/* @layer renderer-app @kind logic */
import { RETRY_MS } from './sound-page.constants.js';

const openFeed = ({ url, onSetup, onPacket }) => {
  const state = { socket: null, wait: RETRY_MS.first };

  const takeText = (text) => {
    const message = JSON.parse(text);
    if (message.setup) onSetup(message.setup);
  };

  const connect = () => {
    const socket = new WebSocket(url);
    socket.binaryType = 'arraybuffer';
    state.socket = socket;
    socket.onopen = () => {
      state.wait = RETRY_MS.first;
    };
    socket.onmessage = ({ data }) => (typeof data === 'string' ? takeText(data) : onPacket(data));
    socket.onclose = () => {
      state.socket = null;
      setTimeout(connect, state.wait);
      state.wait = Math.min(RETRY_MS.most, state.wait * 2);
    };
  };

  const report = (sound) => {
    if (state.socket?.readyState === WebSocket.OPEN) state.socket.send(JSON.stringify({ report: 'sound', sound }));
  };

  connect();
  return { report };
};

export { openFeed };
