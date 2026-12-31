/* @layer packages @kind logic */
import { jsonOf } from './json-of';
import { madeForLater } from './made-for-later';
import { manifestProblems } from './manifest-problems';
import { modManifestSchema } from './mod-manifest-schema';
import type { ModProblem } from './mod-problem.type';
import type { Parsed } from './parse-mod-manifest.type';

const refuse = (problem: ModProblem): Parsed => ({ ok: false, problem });

const checked = (value: unknown): Parsed => {
  const read = modManifestSchema.safeParse(value);
  if (!read.success) {
    const [issue] = read.error.issues;
    return refuse({ kind: 'bad-field', field: issue?.path.join('.') ?? '', detail: issue?.message ?? '' });
  }
  const [problem] = manifestProblems(read.data);
  return problem === undefined ? { ok: true, manifest: read.data } : refuse(problem);
};

const parseModManifest = (text: string): Parsed => {
  const json = jsonOf(text);
  if ('detail' in json) return refuse({ kind: 'not-json', detail: json.detail });
  const later = madeForLater(json.value);
  return later === null ? checked(json.value) : refuse(later);
};

export { parseModManifest };
