/* @layer shared-run @kind logic */
import { modsOfPart } from '../log/mods-of-part';
import type { PlayedPart } from './part-findings.type';
import type { ProofFinding } from './proof-result.type';
import { sameMods } from './same-mods';

const modFindings = ({ part, index, mods, modFilesBefore }: PlayedPart): ProofFinding[] => {
  const at = { part: index, from: 0, to: 0, detail: 'mods' };
  const known = new Set(modFilesBefore.map((file) => JSON.stringify(file)));
  const isOtherMemory = (part.mods?.files ?? []).some((file) => !known.has(JSON.stringify(file)));
  return [
    ...(sameMods(modsOfPart(part), mods) ? [] : [{ ...at, kind: 'setup' } as const]),
    ...(isOtherMemory ? [{ ...at, kind: index === 0 ? 'start' : 'save' } as const] : []),
  ];
};

export { modFindings };
