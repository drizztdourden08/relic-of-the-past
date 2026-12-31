/* @layer packages @kind logic */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import JSZip from 'jszip';
import { appFacts } from './app-facts';
import { OUT_NAMES, README } from './build-tool.constants';
import { bundle } from './bundle';
import { licencesText } from './licences-text';

const ZIP_DATE = new Date(Date.UTC(1980, 0, 1));

const writeSample = (tool: string, out: string): void => {
  const place = mkdtempSync(join(tmpdir(), 'rotp-mod-build-'));
  execFileSync(process.execPath, [tool, 'new', join(place, 'sample'), '--from', 'rule']);
  copyFileSync(join(place, 'sample/GUIDE.md'), join(out, OUT_NAMES.guide));
  copyFileSync(join(place, 'sample/types/rotp-mod.d.ts'), join(out, OUT_NAMES.types));
  rmSync(place, { recursive: true, force: true });
};

const writeZip = async (out: string): Promise<void> => {
  const zip = new JSZip();
  for (const name of [OUT_NAMES.tool, OUT_NAMES.guide, OUT_NAMES.types, OUT_NAMES.readme, OUT_NAMES.licences]) {
    zip.file(name, readFileSync(join(out, name)), { date: ZIP_DATE, createFolders: false });
  }
  const bytes = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  writeFileSync(join(out, OUT_NAMES.zip), bytes);
  writeFileSync(join(out, OUT_NAMES.sum), `${createHash('sha256').update(bytes).digest('hex')}  ${OUT_NAMES.zip}\n`);
};

const buildTool = async (root: string, out: string): Promise<void> => {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const facts = appFacts(root);
  const tool = join(out, OUT_NAMES.tool);
  const bundled = await bundle(join(root, 'packages/mods-cli/src/main.ts'), tool, facts);
  writeSample(tool, out);
  writeFileSync(join(out, OUT_NAMES.readme), README.replaceAll('{version}', facts.version));
  writeFileSync(join(out, OUT_NAMES.licences), licencesText(root, bundled));
  await writeZip(out);
};

export { buildTool };
