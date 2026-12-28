/* @layer renderer-lib @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { languages } from '@rotp/languages';
import type { ExtractedPack } from '@rotp/languages';
import { log } from '@app/log-bus';
import { runExtractStep } from '../extraction-client';

const ensureRomFonts = async (files: FileStore, romBytes: Uint8Array): Promise<void> => {
  const missing = await languages.missingRomFonts(files);
  if (missing.length === 0) return;
  const pack = await runExtractStep<'language', ExtractedPack>({
    step: 'language', title: msg('data-manager:jobs.read-base-fonts'), subject: 'rom', romBytes, input: undefined,
  });
  await languages.writeRomFont(files, pack.code, { fontData: pack.fontData, fontWidth: pack.fontWidth });
  const lacking = missing.filter((base) => base !== pack.code);
  if (lacking.length > 0) {
    log.app(`[Languages] No letters for ${lacking.join(', ')}: the sets built on them stay out of the game until that game file is imported`, 'warn');
  }
};

export { ensureRomFonts };
