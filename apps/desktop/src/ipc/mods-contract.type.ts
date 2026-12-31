/* @layer shared-types @kind types */
interface ModRequest {
  url: string;
  method: string;
  headers: Readonly<Record<string, string>>;
  body: Uint8Array | null;
}

interface ModResponse {
  url: string;
  status: number;
  headers: Readonly<Record<string, string>>;
  body: Uint8Array;
}

type ModFetched = { ok: true; response: ModResponse } | { ok: false; error: string };

interface ModsInvokeContract {
  'mods:fetch': (modId: string, request: ModRequest) => Promise<ModFetched>;
}

export type { ModFetched, ModRequest, ModResponse, ModsInvokeContract };
