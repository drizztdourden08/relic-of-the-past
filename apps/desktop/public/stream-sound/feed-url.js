/* @layer renderer-app @kind logic */
import { FEED_PATH, KEY_PARAM } from './sound-page.constants.js';

const feedUrl = ({ protocol, host, search }) => {
  const key = new URLSearchParams(search).get(KEY_PARAM);
  const query = key === null ? '' : `?${KEY_PARAM}=${encodeURIComponent(key)}`;
  return `${protocol === 'https:' ? 'wss:' : 'ws:'}//${host}${FEED_PATH}${query}`;
};

export { feedUrl };
