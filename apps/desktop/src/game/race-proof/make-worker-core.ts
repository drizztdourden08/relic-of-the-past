/* @layer renderer-lib @kind logic */
import type { ProofCore } from '@rotp/run-proof';
import { FACTORY_NAME } from './race-proof.constants';
import type { CoreFactory, ProofJob } from './race-proof.type';

const factoryHere = (): CoreFactory | undefined => Reflect.get(globalThis, FACTORY_NAME) as CoreFactory | undefined;

const importHere = (glue: string): void => {
  const run: unknown = Reflect.get(globalThis, 'importScripts');
  if (typeof run !== 'function') throw new Error('this worker is a module');
  Reflect.apply(run, globalThis, [glue]);
};

const importAsModule = async (glue: string): Promise<void> => {
  const text = await (await fetch(glue)).text();
  const url = URL.createObjectURL(new Blob([`${text}\nglobalThis.${FACTORY_NAME} = ${FACTORY_NAME};`], { type: 'text/javascript' }));
  await import(/* @vite-ignore */ url);
};

const loadGlue = async (glue: string): Promise<CoreFactory> => {
  try {
    importHere(glue);
  } catch {
    await importAsModule(glue);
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
