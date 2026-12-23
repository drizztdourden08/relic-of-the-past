/* @layer renderer-hud @kind logic */
const errorText = (e: unknown): string => (e instanceof Error ? e.message : String(e));

export { errorText };
