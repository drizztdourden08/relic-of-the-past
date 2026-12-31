/* @layer packages @kind logic */
import { PRIVATE_RANGES, PUBLIC_V6_RE, V4_RE, WRAPPED_V6_RE } from './is-private-address.constants';

const isPrivateAddress = (address: string): boolean => {
  const parts = V4_RE.exec(address)?.slice(1).map(Number);
  if (parts === undefined) return !PUBLIC_V6_RE.test(address) || WRAPPED_V6_RE.test(address);
  const value = parts.reduce((sum, part) => sum * 256 + part, 0);
  return PRIVATE_RANGES.some(([start, bits]) => Math.floor(value / 2 ** (32 - bits)) === Math.floor(start / 2 ** (32 - bits)));
};

export { isPrivateAddress };
