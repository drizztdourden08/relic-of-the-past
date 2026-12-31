/* @layer packages @kind logic */
import { firstRepeat } from './first-repeat';
import { fitsControl } from './fits-control';
import { MOD_API_VERSION, MOD_FORMAT, MOD_FORMAT_VERSION } from './mod-manifest.constants';
import { modManifestSchema } from './mod-manifest-schema';
import type { ModManifest } from './mod-manifest.type';
import type { ModProblem } from './mod-problem.type';

type Parsed = { ok: true; manifest: ModManifest } | { ok: false; problem: ModProblem };

const refuse = (problem: ModProblem): Parsed => ({ ok: false, problem });

const jsonOf = (text: string): { value: unknown } | { detail: string } => {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    return { detail: error instanceof Error ? error.message : String(error) };
  }
};

const fieldsOf = (value: unknown): Partial<Record<keyof ModManifest, unknown>> =>
  (typeof value === 'object' && value !== null ? value : {});

const madeForLater = (value: unknown): ModProblem | null => {
  const { format, formatVersion, api, level } = fieldsOf(value);
  if (format !== MOD_FORMAT) return null;
  if (level === 'full') return { kind: 'full-access' };
  if (typeof formatVersion === 'number' && formatVersion > MOD_FORMAT_VERSION) return { kind: 'newer', detail: String(formatVersion) };
  return typeof api === 'string' && api !== MOD_API_VERSION ? { kind: 'newer', detail: api } : null;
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

const parseModManifest = (text: string): Parsed => {
  const json = jsonOf(text);
  if ('detail' in json) return refuse({ kind: 'not-json', detail: json.detail });
  const later = madeForLater(json.value);
  if (later !== null) return refuse(later);
  const read = modManifestSchema.safeParse(json.value);
  if (!read.success) {
    const [issue] = read.error.issues;
    return refuse({ kind: 'bad-field', field: issue?.path.join('.') ?? '', detail: issue?.message ?? '' });
  }
  const problem = repeatIn(read.data) ?? wrongStart(read.data) ?? codeInContent(read.data) ?? rulesWithoutAccess(read.data);
  return problem === null ? { ok: true, manifest: read.data } : refuse(problem);
};

export { parseModManifest };
