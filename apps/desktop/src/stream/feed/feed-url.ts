/* @layer renderer-app @kind logic */
import { FEED_PATH_PREFIX, KEY_PARAM, PREVIEW_PARAM } from '@rotp/stream-views';

const feedUrl = ({ protocol, host, pathname, search }: Location): string => {
  const given = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const name of [KEY_PARAM, PREVIEW_PARAM]) {
    const value = given.get(name);
    if (value !== null) kept.set(name, value);
  }
  const query = kept.size === 0 ? '' : `?${kept.toString()}`;
  return `${protocol === 'https:' ? 'wss:' : 'ws:'}//${host}${FEED_PATH_PREFIX}${pathname}${query}`;
};

export { feedUrl };
