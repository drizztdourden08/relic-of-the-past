/* @layer renderer-lib @kind logic */
import { HOME_VERSION, PROOF_HEX, PROOFS_MAX, SALT_HEX } from './home-link.constants';
import type { HomeProofs } from './home-link.type';

const parsed = (body: string): Record<string, unknown> | null => {
  try {
    const value: unknown = JSON.parse(body);
    return typeof value === 'object' && value !== null ? value as Record<string, unknown> : null;
  } catch {
    return null;
  }
};

const isProof = (value: unknown): value is string => typeof value === 'string' && PROOF_HEX.test(value);

const bytesOfHex = (hex: string): Uint8Array<ArrayBuffer> => Uint8Array.from(hex.match(/../g) ?? [], (pair) => Number.parseInt(pair, 16));

const readHomeProofs = (body: string): HomeProofs | null => {
  const { v, salt, proofs } = parsed(body) ?? {};
  if (v !== HOME_VERSION || typeof salt !== 'string' || !SALT_HEX.test(salt) || !Array.isArray(proofs)) return null;
  return { salt: bytesOfHex(salt), proofs: proofs.filter(isProof).slice(0, PROOFS_MAX) };
};

export { readHomeProofs };
