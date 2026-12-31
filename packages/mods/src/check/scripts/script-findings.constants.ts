/* @layer packages @kind constants */
import type { ScriptKind } from './read-scripts.type';

const EXPORT_OF: Readonly<Record<ScriptKind, string>> = { app: 'start', page: 'draw' };

export { EXPORT_OF };
