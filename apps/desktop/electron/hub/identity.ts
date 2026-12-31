/* @layer electron-main @kind logic */
import { HUB_ROUTES } from '@rotp/hub-contracts';
import type { HubLookup } from '@app/ipc';
import { callApi, isApiError, MOVED_STATUS } from './client';
import type { HubApi } from './endpoints';
import { readToken, clearToken } from './token-store';
import { deviceLabel } from './device';
import { UNAUTHORIZED } from './identity.constants';
import type { MeResponse } from './identity.type';

const fetchMe = async (api: HubApi): Promise<HubLookup> => {
  const token = await readToken();
  if (!token) return { me: null, notice: null };
  try {
    const me = await callApi<MeResponse>(api, { route: HUB_ROUTES.me, token });
    return { me: { user: me.user, identities: me.identities, deviceLabel: deviceLabel() }, notice: null };
  } catch (err) {
    if (!isApiError(err)) return { me: null, notice: null };
    if (err.status === UNAUTHORIZED) await clearToken();
    return { me: null, notice: err.status === MOVED_STATUS ? err.message : null };
  }
};

export { fetchMe };
