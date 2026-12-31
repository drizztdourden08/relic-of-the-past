/* @layer packages @kind logic */
import { globSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { Plugin } from 'esbuild';
import { GLOB_RE } from './glob-plugin.constants';

const importsIn = (source: string, folder: string): string => {
  const head: string[] = [];
  const body = source.replace(GLOB_RE, (_whole: string, pattern: string, given: string | undefined) => {
    const options = given ?? '';
    const isEager = options.includes('eager: true');
    const isDefault = options.includes("import: 'default'");
    const ending = options.includes("'?raw'") ? '?raw' : '';
    const files = globSync(pattern, { cwd: folder }).map((file) => file.replaceAll('\\', '/')).sort().map((file) => (file.startsWith('.') ? file : `./${file}`));
    const entries = files.map((file) => {
      const address = JSON.stringify(`${file}${ending}`);
      if (!isEager) return `${JSON.stringify(file)}: () => import(${address})${isDefault ? '.then((found) => found.default)' : ''}`;
      const name = `rotpGlob${head.length}`;
      head.push(isDefault ? `import ${name} from ${address};` : `import * as ${name} from ${address};`);
      return `${JSON.stringify(file)}: ${name}`;
    });
    return `({ ${entries.join(', ')} })`;
  });
  if (body.includes('import.meta.glob')) throw new Error(`A list of files in ${folder} is written in a way this build cannot read.`);
  return `${head.join('')}${body}`;
};

const globPlugin: Plugin = {
  name: 'lists-of-files',
  setup: (build) => {
    build.onLoad({ filter: /[\\/]src[\\/].*\.ts$/ }, ({ path }) => {
      const source = readFileSync(path, 'utf8');
      return source.includes('import.meta.glob') ? { contents: importsIn(source, dirname(path)), loader: 'ts' } : null;
    });
  },
};

export { globPlugin };
