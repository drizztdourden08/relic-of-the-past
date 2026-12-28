import { FEED_PATH, KEY_PARAM, RETRY_MS } from './sound-page.constants.js';

const feedUrl = () => {
  const { protocol, host, search } = window.location;
  const key = new URLSearchParams(search).get(KEY_PARAM);
  const query = key === null ? '' : `?${KEY_PARAM}=${encodeURIComponent(key)}`;
  return `${protocol === 'https:' ? 'wss:' : 'ws:'}//${host}${FEED_PATH}${query}`;
};

const openFeed = ({ onSetup, onPacket }) => {
  const state = { socket: null, wait: RETRY_MS.first };

  const takeText = (text) => {
    const message = JSON.parse(text);
    if (message.setup) onSetup(message.setup);
  };

  const connect = () => {
    const socket = new WebSocket(feedUrl());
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
