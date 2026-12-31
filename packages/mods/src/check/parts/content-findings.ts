/* @layer packages @kind logic */
import { createMemFileStore } from '@rotp/game-core/mem-file-store';
import { CLAIMS_IN } from '../../content/claims-in.constants';
import type { ContentKind } from '../../content/mod-content.type';
import { PUT_PACK } from '../../content/put-pack.constants';
import type { CheckInput } from '../check-input.type';
import type { ModFinding } from '../mod-finding.type';
import { paletteFault } from './palette-fault';
import { STRANGE_IDS } from './strange-ids.constants';
import { TRIAL_ID } from './content-findings.constants';

const packFindings = async (kind: ContentKind, file: string, bytes: Uint8Array): Promise<ModFinding[]> => {
  try {
    await CLAIMS_IN[kind](bytes);
    await PUT_PACK[kind](createMemFileStore(), TRIAL_ID, bytes);
    return (await STRANGE_IDS[kind]?.(bytes) ?? []).map((problem) => ({ level: 'warning', file, problem }));
  } catch (error) {
    const palette = kind === 'sprites' ? await paletteFault(bytes).catch(() => null) : null;
    return [{ level: 'error', file, problem: palette ?? { kind: 'bad-content', detail: error instanceof Error ? error.message : String(error) } }];
  }
};

const contentFindings = async ({ manifest, files }: CheckInput): Promise<ModFinding[]> => {
  const findings = await Promise.all(manifest.adds.content.map(async ({ kind, file }): Promise<ModFinding[]> => {
    const bytes = files.get(file);
    return bytes === undefined ? [] : packFindings(kind, file, bytes);
  }));
  return findings.flat();
};

export { contentFindings };
