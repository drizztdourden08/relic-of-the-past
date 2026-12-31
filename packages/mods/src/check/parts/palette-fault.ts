/* @layer packages @kind logic */
import { unzip } from '@rotp/roms';
import type { FindingProblem } from '../mod-finding.type';
import { COLOURS, COLOUR_RE, SPRITES_FILE } from './palette-fault.constants';
import type { LooseSprites } from './palette-fault.type';

const isPalette = (colours: unknown): boolean =>
  Array.isArray(colours) && colours.length === COLOURS && colours.every((colour) => typeof colour === 'string' && COLOUR_RE.test(colour));

const paletteFault = async (bytes: Uint8Array): Promise<FindingProblem | null> => {
  const file = (await unzip(bytes).catch(() => [])).find(({ name }) => name === SPRITES_FILE);
  if (file === undefined) return null;
  const { replacements = [] } = JSON.parse(new TextDecoder().decode(file.bytes)) as LooseSprites;
  for (const { target = '', palettes = {} } of replacements) {
    const wrong = Object.keys(palettes).find((name) => !isPalette(palettes[name]));
    if (wrong !== undefined) return { kind: 'palette-fault', target, detail: wrong };
  }
  return null;
};

export { paletteFault };
