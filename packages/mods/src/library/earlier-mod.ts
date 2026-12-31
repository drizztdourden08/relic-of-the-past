/* @layer packages @kind logic */
import { sha256Hex } from '@drizztdourden08/brock-core';
import type { FileStore } from '@drizztdourden08/brock-core';
import { readRmod } from '../archive/read-rmod';
import type { OpenedRmod } from '../archive/rmod.type';
import { ModReadError } from '../read/mod-read-error';
import { aboutMod } from './about-mod';
import { archiveOf } from './install-mod';

const earlierMod = async (files: FileStore, id: string, version: string): Promise<OpenedRmod> => {
  const wanted = (await aboutMod.read(files, id)).kept.find((one) => one.version === version);
  const bytes = wanted === undefined ? null : await files.readBytes(archiveOf(id, version)).catch(() => null);
  if (bytes === null) throw new ModReadError({ kind: 'missing-file', detail: version });
  if (await sha256Hex(bytes) !== wanted?.sha256) throw new ModReadError({ kind: 'damaged', detail: version });
  return readRmod(bytes);
};

export { earlierMod };
