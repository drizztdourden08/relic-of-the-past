/* @layer electron-main @kind logic */
import { isIP } from 'net';
import { mayReach } from '@rotp/mods';

const checkedAddress = (address: string, granted: readonly string[], from?: URL): URL => {
  const url = new URL(address, from);
  const host = url.hostname.replace(/\.$/, '');
  if (url.protocol !== 'https:' || url.port !== '' || url.username !== '' || url.password !== '') throw new Error('Only plain https addresses are allowed.');
  if (isIP(host.replace(/^\[|\]$/g, '')) !== 0) throw new Error('An address needs a name, not a number.');
  if (!mayReach(granted, host)) throw new Error(`mod.json does not ask for ${host}, or you did not allow it.`);
  return url;
};

export { checkedAddress };
