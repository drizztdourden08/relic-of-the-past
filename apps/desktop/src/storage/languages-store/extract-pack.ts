/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { languages } from '@rotp/languages';
import type { ExtractedPack } from '@rotp/languages';
import { runExtractStep } from '../extraction-client';
import { changeText, rebuildRoms } from '../assets-store';
import { platformFiles } from '../platform-files';
import type { ImportReport } from '../import-job';
import type { LanguageResult } from './languages-store.type';

const extractPack = async (romBytes: Uint8Array, report: ImportReport): Promise<LanguageResult> => {
  report.phase('decode', msg('data-manager:jobs.line.decodeDialogue'));
  const pack = await runExtractStep<'language', ExtractedPack>({
    step: 'language', title: msg('data-manager:jobs.extract-dialogue'), subject: 'rom', romBytes, input: undefined,
  });
  await changeText(() => languages.writePack(platformFiles(), pack));
  report.phase('extract', msg('data-manager:jobs.line.bakeAssets'));
  await rebuildRoms();
  return { success: true, code: pack.code };
};

export { extractPack };
