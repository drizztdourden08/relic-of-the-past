/* @layer packages @kind logic */
import { createContext, runInContext } from 'node:vm';
import type { Hear } from './app-calls-now.type';
import { SCRIPT_RE } from './app-calls-now.constants';

const nothing = (): undefined => undefined;

const workerCode = (html: string): string => {
  const script = SCRIPT_RE.exec(html)?.[1];
  if (script === undefined) throw new Error('The closed page has no script any more.');
  const written: string[] = [];
  const ears: Hear[] = [];
  const context = createContext({
    addEventListener: (_name: string, run: Hear) => { ears.push(run); },
    document: { createElement: () => ({}), head: { append: nothing } },
    Blob: class { constructor([text = '']: string[]) { written.push(text); } },
    URL: { createObjectURL: () => '' },
    Worker: class { addEventListener = nothing; postMessage = nothing; },
  });
  runInContext(script, context);
  ears[0]?.({ data: { kind: 'app', code: '', texts: {}, settings: {} }, ports: [{}] });
  return written.find((text) => text !== '') ?? '';
};

export { workerCode };
