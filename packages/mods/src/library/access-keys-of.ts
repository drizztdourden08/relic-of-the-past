/* @layer packages @kind logic */
import type { ModManifest } from '../manifest/mod-manifest.type';
import { keysOfAccess } from './keys-of-access';

const accessKeysOf = ({ level, access }: Pick<ModManifest, 'level' | 'access'>): string[] =>
  [...(level === 'content' ? [] : ['code']), ...access.flatMap(keysOfAccess)];

export { accessKeysOf };
