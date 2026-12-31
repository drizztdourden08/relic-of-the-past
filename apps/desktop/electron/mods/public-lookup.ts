/* @layer electron-main @kind logic */
import { lookup } from 'dns';
import type { LookupFunction } from 'net';
import { isPrivateAddress } from '@rotp/mods';

const publicLookup: LookupFunction = (host, options, done) => {
  lookup(host, { family: options.family, hints: options.hints, all: true }, (error, found) => {
    if (error) {
      done(error, '');
      return;
    }
    const [first] = found;
    if (first === undefined || found.some(({ address }) => isPrivateAddress(address))) done(new Error(`${host} is not a public address.`), '');
    else if (options.all === true) done(null, found);
    else done(null, first.address, first.family);
  });
};

export { publicLookup };
