/* @layer renderer-lib @kind logic */
import { isLocalServerAddress } from '@drizztdourden08/brock-randomizer/archipelago';
import { DEFAULT_PORT } from '@drizztdourden08/archipelia-lobby-protocol';
import { OWN_COMPUTER, PLAIN_URL } from './home-link.constants';
import type { HomeTarget } from './home-link.type';

const parsed = (text: string): URL | null => {
  try {
    return new URL(text);
  } catch {
    return null;
  }
};

const homeTargetOf = (address: string): HomeTarget | null => {
  const text = address.trim();
  if (text.includes('://') && !PLAIN_URL.test(text)) return null;
  const url = parsed(PLAIN_URL.test(text) ? text : `ws://${text}`);
  if (url === null || !isLocalServerAddress(url.host)) return null;
  return {
    host: url.hostname.replace(/^\[|\]$/g, ''),
    port: url.port === '' ? DEFAULT_PORT : Number(url.port),
    isOwnComputer: OWN_COMPUTER.test(url.hostname),
  };
};

export { homeTargetOf };
