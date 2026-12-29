/* @layer renderer-lib @kind logic */
import type { ProofCore } from '@rotp/run-proof';
import type { ProofJob } from './race-proof.type';

type CoreFactory = (options: object) => Promise<ProofCore>;

const factoryHere = (): CoreFactory | undefined => Reflect.get(globalThis, 'Zelda3') as CoreFactory | undefined;

const importHere = (glue: string): void => {
  const run: unknown = Reflect.get(globalThis, 'importScripts');
  if (typeof run !== 'function') throw new Error('this worker is a module');
  Reflect.apply(run, globalThis, [glue]);
};

const loadGlue = async (glue: string): Promise<CoreFactory> => {
  try {
    importHere(glue);
  } catch {
    const text = await (await fetch(glue)).text();
    Reflect.set(globalThis, 'Zelda3', new Function(`${text}; return Zelda3;`)());
  }
  const factory = factoryHere();
  if (factory === undefined) throw new Error('the core did not load');
  return factory;
};

const makeWorkerCore = async ({ glue, core }: Pick<ProofJob, 'glue' | 'core'>): Promise<ProofCore> => {
  const factory = factoryHere() ?? await loadGlue(glue);
  return factory({
    noInitialRun: true,
    print: () => undefined,
    printErr: () => undefined,
    instantiateWasm: (imports: WebAssembly.Imports, done: (instance: WebAssembly.Instance, module: WebAssembly.Module) => void) => {
      void WebAssembly.instantiate(core, imports).then((instance) => { done(instance, core); });
      return {};
    },
  });
};

export { makeWorkerCore };
