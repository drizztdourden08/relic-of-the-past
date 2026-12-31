/* @layer packages @kind logic */
import { firstRepeat } from './first-repeat';
import { fitsControl } from './fits-control';
import { madeForLater } from './made-for-later';
import { modManifestSchema } from './mod-manifest-schema';
import type { ModManifest } from './mod-manifest.type';
import type { ModProblem } from './mod-problem.type';
import type { Parsed } from './parse-mod-manifest.type';

const refuse = (problem: ModProblem): Parsed => ({ ok: false, problem });

const jsonOf = (text: string): { value: unknown } | { detail: string } => {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    return { detail: error instanceof Error ? error.message : String(error) };
  }
};

const repeatIn = ({ adds }: ModManifest): ModProblem | null => {
  const setting = firstRepeat(adds.settings.map(({ key }) => key));
  if (setting !== null) return { kind: 'bad-field', field: 'adds.settings', detail: setting };
  const page = firstRepeat(adds.pages.map(({ id }) => id));
  return page === null ? null : { kind: 'bad-field', field: 'adds.pages', detail: page };
};

const wrongStart = ({ adds }: ModManifest): ModProblem | null => {
  const at = adds.settings.findIndex((setting) => !fitsControl(setting, setting.initial));
  return at < 0 ? null : { kind: 'bad-field', field: `adds.settings.${at}.initial`, detail: String(adds.settings[at]?.initial) };
};

const rulesWithoutAccess = ({ rules, access }: ModManifest): ModProblem | null =>
  ((rules !== undefined) === access.some(({ kind }) => kind === 'game.rules') ? null : { kind: 'bad-field', field: 'access', detail: 'game.rules' });

const codeInContent = ({ level, app, rules, adds }: ModManifest): ModProblem | null =>
  (level === 'content' && (app !== undefined || rules !== undefined || adds.pages.length > 0) ? { kind: 'bad-field', field: 'level', detail: level } : null);

const problemIn = (manifest: ModManifest): ModProblem | null => repeatIn(manifest) ?? wrongStart(manifest) ?? codeInContent(manifest) ?? rulesWithoutAccess(manifest);

const checked = (value: unknown): Parsed => {
  const read = modManifestSchema.safeParse(value);
  if (!read.success) {
    const [issue] = read.error.issues;
    return refuse({ kind: 'bad-field', field: issue?.path.join('.') ?? '', detail: issue?.message ?? '' });
  }
  const problem = problemIn(read.data);
  return problem === null ? { ok: true, manifest: read.data } : refuse(problem);
};

const parseModManifest = (text: string): Parsed => {
  const json = jsonOf(text);
  if ('detail' in json) return refuse({ kind: 'not-json', detail: json.detail });
  const later = madeForLater(json.value);
  return later === null ? checked(json.value) : refuse(later);
};

export { parseModManifest };
