/* @layer electron-preload @kind logic */
import type { PreloadNamespace } from '@drizztdourden08/brock-electron/preload';
import type { InvokeArg } from './namespace-args.type';

const shadowCastingNamespace: PreloadNamespace = {
  id: 'shadowCasting',
  build: ({ invoke }) => ({
    load: () => invoke('shadow-casting:load'),
    save: (data: InvokeArg<'shadow-casting:save'>) => invoke('shadow-casting:save', data),
  }),
};

export { shadowCastingNamespace };
