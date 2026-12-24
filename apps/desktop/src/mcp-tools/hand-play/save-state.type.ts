/* @layer renderer-app @kind types */
interface SaveRequest {
  profileId: string;
  name: string;
  overwrite: boolean;
}

interface SaveAnswer {
  ok: boolean;
  error?: string;
  name?: string;
  id?: string;
  replaced?: boolean;
  picture?: boolean;
  nearMatches?: string[];
}

export type { SaveAnswer, SaveRequest };
