/* @layer packages @kind logic */
import { globSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const PACKAGE_RE = /^(.*node_modules[\\/](?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/;

const licencesText = (root: string, bundled: readonly string[]): string => {
  const folders = new Set(bundled.flatMap((file) => PACKAGE_RE.exec(resolve(file))?.[1] ?? []));
  const named = new Map([...folders].sort().map((folder): [string, string] => {
    const { name, version } = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8')) as { name: string; version: string };
    const [file] = globSync('{LICENSE,LICENCE,License,license}*', { cwd: folder });
    return [`${name} ${version}`, file === undefined ? '' : readFileSync(join(folder, file), 'utf8').trim()];
  }));
  const parts = [...named].filter(([name, text]) => text !== '' && !name.startsWith('quickjs-wasi')).map(([name, text]) => `## ${name}\n\n\`\`\`text\n${text}\n\`\`\``);
  const own = readFileSync(join(root, 'LICENSE'), 'utf8').trim();
  const engine = readFileSync(join(root, 'packages/mod-rules/LICENCES.md'), 'utf8').replace(/^<!--.*-->\n/, '').replace(/^#/gm, '##').trim();
  return `# Licences\n\n## rotp-mod\n\n\`\`\`text\n${own}\n\`\`\`\n\n${engine}\n\n${parts.join('\n\n')}\n`;
};

export { licencesText };
