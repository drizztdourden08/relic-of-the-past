/* @layer renderer-stores @kind logic */
import type { IpcApi } from '@drizztdourden08/brock-core';
import { hostApi } from '@drizztdourden08/brock-react';
import type { HubLookup } from '@app/ipc';

const fetchHubMe = async (): Promise<HubLookup> => {
  const api: Partial<IpcApi> | null = hostApi();
  return api?.hubMe ? api.hubMe() : { me: null, notice: null };
};

export { fetchHubMe };
