/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FileStore } from '@drizztdourden08/brock-core';
import { keepRomLanguage, outdatedRomSets } from '@rotp/languages';
import type { ExtractedPack } from '@rotp/languages';
import { log } from '@app/log-bus';
import { findReleaseRom } from '../asset-files';
import { errorMessage } from '../error-message';
import { runExtractStep } from '../extraction-client';
import { platformFiles } from '../platform-files';

const attempted = new Set<string>();
let running: Promise<void> | null = null;

const renewOne = async (files: FileStore, id: string): Promise<void> => {
  const romBytes = await findReleaseRom(files, id);
  if (romBytes === null) {
    log.app(`[Languages] "${id}" was read by an older version and its ROM is not in the library, so it stays as it is`, 'warn');
    return;
  }
  const pack = await runExtractStep<'language', ExtractedPack>({
    step: 'language', title: msg('data-manager:jobs.read-rom-language'), subject: id, romBytes, input: undefined,
  });
  await keepRomLanguage(files, pack);
  log.app(`[Languages] "${id}" was read again from its ROM`);
};

const renewOutdated = async (): Promise<void> => {
  const files = platformFiles();
  for (const id of await outdatedRomSets(files)) {
    if (attempted.has(id)) continue;
    attempted.add(id);
    await renewOne(files, id).catch((err: unknown) => {
      log.error(`[Languages] "${id}" could not be read again from its ROM: ${errorMessage(err)}`);
    });
  }
};

const renewRomLanguages = (): Promise<void> => {
  running ??= renewOutdated()
    .catch((err: unknown) => { log.error(`[Languages] The stored ROM languages could not be checked: ${errorMessage(err)}`); })
    .finally(() => { running = null; });
  return running;
};

export { renewRomLanguages };
