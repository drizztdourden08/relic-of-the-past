/* @layer packages @kind types */
import type { ModManifest } from './mod-manifest.type';
import type { ModProblem } from './mod-problem.type';

type Parsed = { ok: true; manifest: ModManifest } | { ok: false; problem: ModProblem };

export type { Parsed };
