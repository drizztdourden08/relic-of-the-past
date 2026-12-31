/* @layer renderer-stores @kind logic */
import type { IpcApi } from '@drizztdourden08/brock-core';
import { hostApi } from '@drizztdourden08/brock-react';
import type { PackReviews } from '@app/ipc';

const fetchPackReviews = async (withCount: boolean): Promise<Partial<PackReviews>> => {
  const api: Partial<IpcApi> | null = hostApi();
  try {
    return (await api?.packReviews?.(withCount)) ?? { waiting: 0 };
  } catch {
    return { waiting: 0 };
  }
};

export { fetchPackReviews };
