/* @layer renderer-lib @kind logic */
import type { HomeHost } from '@app/ipc/home-link-contract.type';
import { homeTargetOf } from './home-target-of';

const known = new Map<string, Map<string, string>>();

const keyOf = ({ host, port }: HomeHost): string => `${host}|${port}`;

const provenHosts = {
  find: (host: HomeHost, code: string): string | null => known.get(keyOf(host))?.get(code) ?? null,
  keep: (host: HomeHost, code: string, fingerprint: string): void => {
    known.set(keyOf(host), new Map([[code, fingerprint]]));
  },
  drop: (host: HomeHost): void => {
    known.delete(keyOf(host));
  },
  forget: (server: string): void => {
    const target = homeTargetOf(server);
    if (target !== null) provenHosts.drop(target);
  },
};

export { provenHosts };
