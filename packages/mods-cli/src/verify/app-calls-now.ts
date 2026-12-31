/* @layer packages @kind logic */
import { createContext, runInContext } from 'node:vm';
import { BOOT_LINE } from './app-calls-now.constants';
import type { Hear } from './app-calls-now.type';
import { workerCode } from './worker-code';

const pathsIn = (value: object, front = ''): string[] => Object.entries(value).flatMap(([name, inner]: [string, unknown]) =>
  (typeof inner === 'object' && inner !== null ? pathsIn(inner, `${front}${name}.`) : [`${front}${name}`]));

const appCallsNow = async (html: string): Promise<string[]> => {
  const code = workerCode(html);
  if (!code.includes(BOOT_LINE)) throw new Error('The closed page starts app.js in another way now.');
  const taken: object[] = [];
  const ears: Hear[] = [];
  const context = createContext({ addEventListener: (_name: string, run: Hear) => { ears.push(run); }, take: (app: object) => { taken.push(app); } });
  runInContext(code.replace(BOOT_LINE, '{ start: take }'), context);
  await ears[0]?.({ data: { texts: {}, settings: {} }, ports: [{ postMessage: () => undefined }] });
  return pathsIn(taken[0] ?? {});
};

export { appCallsNow };
