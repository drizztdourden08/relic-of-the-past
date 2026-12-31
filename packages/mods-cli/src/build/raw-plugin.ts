/* @layer packages @kind logic */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'esbuild';
import { RAW } from './raw-plugin.constants';

const rawPlugin: Plugin = {
  name: 'raw-files',
  setup: (build) => {
    build.onResolve({ filter: /\?raw$/ }, ({ path, resolveDir }) => ({ path: resolve(resolveDir, path.slice(0, -RAW.length)), namespace: 'raw-file' }));
    build.onLoad({ filter: /.*/, namespace: 'raw-file' }, ({ path }) => ({ contents: readFileSync(path, 'utf8').replaceAll('\r\n', '\n'), loader: 'text' }));
  },
};

export { rawPlugin };
