/* @layer packages @kind logic */
import type { ModManifest } from '../manifest/mod-manifest.type';

const accessKeysOf = ({ level, access }: Pick<ModManifest, 'level' | 'access'>): string[] => [
  ...(level === 'content' ? [] : ['code']),
  ...access.flatMap((one) => one.hooks.map((hook) => `${one.kind}:${hook}`)),
];

export { accessKeysOf };
