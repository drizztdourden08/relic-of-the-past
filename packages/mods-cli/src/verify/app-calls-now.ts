/* @layer packages @kind logic */
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

const SCRIPT_RE = /<script>([\s\S]*?)<\/script>/;
const BOOT_LINE = 'await import(data.address)';

const pathsIn = (value: object, front = ''): string[] => Object.entries(value).flatMap(([name, inner]: [string, unknown]) =>
  (typeof inner === 'object' && inner !== null ? pathsIn(inner, `${front}${name}.`) : [`${front}${name}`]));

const workerCode = (html: string): string => {
  const script = SCRIPT_RE.exec(html)?.[1];
  if (script === undefined) throw new Error('The closed page has no script any more.');
  let code = '';
  let hear: ((event: object) => void) | null = null;
  const context = createContext({
    addEventListener: (_name: string, run: (event: object) => void) => { hear = run; },
    document: { createElement: () => ({}), head: { append: () => undefined } },
    Blob: class { constructor([text]: string[]) { code ||= text ?? ''; } },
    URL: { createObjectURL: () => '' },
    Worker: class { addEventListener(): void { /* nothing answers here */ } postMessage(): void { /* nothing is sent here */ } },
  });
  runInContext(script, context);
  const start = hear as ((event: object) => void) | null;
  start?.({ data: { kind: 'app', code: '', texts: {}, settings: {} }, ports: [{}] });
  return code;
};

const appCallsNow = async (file: string): Promise<string[]> => {
  const code = workerCode(readFileSync(file, 'utf8'));
  if (!code.includes(BOOT_LINE)) throw new Error('The closed page starts app.js in another way now.');
  let given: object = {};
  let hear: ((event: object) => Promise<void>) | null = null;
  const context = createContext({ addEventListener: (_name: string, run: (event: object) => Promise<void>) => { hear ??= run; }, take: (app: object) => { given = app; } });
  runInContext(code.replace(BOOT_LINE, '{ start: take }'), context);
  const start = hear as ((event: object) => Promise<void>) | null;
  await start?.({ data: { texts: {}, settings: {} }, ports: [{ postMessage: () => undefined }] });
  return pathsIn(given);
};

const pageCallsNow = (file: string): string[] => {
  const page = /const page = \{([\s\S]*?)\n    \};/.exec(readFileSync(file, 'utf8'))?.[1];
  if (page === undefined) throw new Error('The closed page makes the object "page" in another way now.');
  return [...page.matchAll(/^ {6}(\w+):/gm)].map(([, name = '']) => name);
};

export { appCallsNow, pageCallsNow };
