/* @layer renderer-app @kind types */
type OpenLocationResult = { ok: true; name: string; checkId: string } | { ok: false; error: string };

export type { OpenLocationResult };
