/* @layer shared-config @kind logic */
import type { GuardRules, Refusal, RequestFacts } from './check-request.type';
import { sameKey } from './same-key';

const keyRefusal = (key: string | null, networkKey: string | null): Refusal | null => {
  if (networkKey === null) return 'peer';
  return key !== null && sameKey(key, networkKey) ? null : 'key';
};

const checkRequest = ({ method, host, origin, peer, key }: RequestFacts, { hosts, networkKey }: GuardRules): Refusal | null => {
  if (peer === 'outside') return 'peer';
  if (host === null || !hosts.includes(host.toLowerCase())) return 'host';
  if (origin !== null && !hosts.some((name) => origin === `http://${name}`)) return 'origin';
  if (method !== 'GET' && method !== 'HEAD') return 'method';
  return peer === 'network' ? keyRefusal(key, networkKey) : null;
};

export { checkRequest };
