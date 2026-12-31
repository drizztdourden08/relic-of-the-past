/* @layer electron-main @kind types */
import type { ModRequest, ModResponse } from '@app/ipc';

interface OneRequest {
  modId: string;
  url: URL;
  request: ModRequest;
}

type OneAnswer = ModResponse & { location: string | null };

export type { OneAnswer, OneRequest };
