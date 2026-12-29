/* @layer electron-main @kind logic */
import { networkInterfaces } from 'os';
import { peerKindOf } from '@rotp/stream-views';
import type { NetworkAddress } from '../server/server.type';

const privateAddresses = (): NetworkAddress[] =>
  Object.entries(networkInterfaces()).flatMap(([name, entries]) =>
    (entries ?? [])
      .filter(({ family, internal, address }) => family === 'IPv4' && !internal && peerKindOf(address) === 'network')
      .map(({ address }) => ({ address, interface: name })));

export { privateAddresses };
