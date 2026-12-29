/* @layer shared-config @kind logic */
import type { PeerKind } from './check-request.type';
import { MAPPED_PREFIX, OCTET_SHAPE, PRIVATE_RANGES } from './guard.constants';

const leadingOctets = (address: string): [number, number] | null => {
  const parts = address.split('.');
  const octets = parts.map(Number);
  const valid = parts.length === 4 && parts.every((part) => OCTET_SHAPE.test(part)) && octets.every((octet) => octet <= 255);
  return valid ? [octets[0] ?? 0, octets[1] ?? 0] : null;
};

const peerKindOf = (remoteAddress: string | undefined): PeerKind => {
  const address = (remoteAddress ?? '').toLowerCase();
  if (address === '::1') return 'this-computer';
  const octets = leadingOctets(address.startsWith(MAPPED_PREFIX) ? address.slice(MAPPED_PREFIX.length) : address);
  if (!octets) return 'outside';
  const [first, second] = octets;
  if (first === 127) return 'this-computer';
  const isPrivate = PRIVATE_RANGES.some(([head, low, high]) => first === head && second >= low && second <= high);
  return isPrivate ? 'network' : 'outside';
};

export { peerKindOf };
