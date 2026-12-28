/* @layer renderer-app @kind logic */
import { FEED_PATH_PREFIX, KEY_PARAM } from '@rotp/stream-views';

const feedUrl = ({ protocol, host, pathname, search }: Location): string => {
  const key = new URLSearchParams(search).get(KEY_PARAM);
  const query = key === null ? '' : `?${KEY_PARAM}=${encodeURIComponent(key)}`;
  return `${protocol === 'https:' ? 'wss:' : 'ws:'}//${host}${FEED_PATH_PREFIX}${pathname}${query}`;
};

export { feedUrl };
