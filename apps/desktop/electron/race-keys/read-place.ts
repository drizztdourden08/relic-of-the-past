/* @layer electron-main @kind logic */
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';

const isText = (value: unknown): value is string => typeof value === 'string' && value !== '';

const readPlace = (text: string | null): RacePlaceTokens | null => {
  try {
    const { joinToken, hostToken, token } = JSON.parse(text ?? 'null') as Partial<RacePlaceTokens>;
    if (!isText(joinToken)) return null;
    return { joinToken, ...(isText(hostToken) ? { hostToken } : {}), ...(isText(token) ? { token } : {}) };
  } catch {
    return null;
  }
};

export { readPlace };
