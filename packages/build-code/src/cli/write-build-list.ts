/* @layer packages @kind entry */
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { join, resolve } from 'node:path';
import type { OfficialBuild } from '../build.type';
import { ANDROID_PACKAGE, ANDROID_SYSTEM } from '../build.constants';
import { buildHash } from '../hash/build-hash';
import { hashProgram } from '../node/hash-program';
import { buildListName } from '../official/build-list-name';
import { buildListText } from '../official/build-list-text';
import { systemName } from '../system-name';
import { findPrograms } from './find-programs';

const [outDir, version, ...packages] = process.argv.slice(2);
if (outDir === undefined || version === undefined || packages.length === 0) {
  throw new Error('write-list <out folder> <version> <packaged folder or apk>...');
}

const isApk = packages.every((path) => path.endsWith('.apk'));
const system = isApk ? ANDROID_SYSTEM : systemName(process.platform, process.arch);

const apkHash = (path: string): string =>
  buildHash([{ path: ANDROID_PACKAGE, sha256: createHash('sha256').update(fs.readFileSync(path)).digest('hex') }]);

const hashesOf = async (path: string): Promise<string[]> => {
  if (isApk) return [apkHash(path)];
  return Promise.all(findPrograms(path).map(async (root) => (await hashProgram({ root, fs })).hash));
};

const hashes = (await Promise.all(packages.map((path) => hashesOf(resolve(path))))).flat();
if (hashes.length === 0) throw new Error(`No program found in ${packages.join(', ')}`);

const builds: OfficialBuild[] = [...new Set(hashes)].map((hash) => ({ version, system, hash }));
const file = join(resolve(outDir), buildListName(system));
fs.writeFileSync(file, buildListText(builds));
process.stdout.write(`${file}: ${hashes.length} packaged ${system} program(s), ${builds.length} hash(es): ${builds.map(({ hash }) => hash).join(', ')}\n`);
