/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord, TargetCell } from '@rotp/game-data';
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { decodePng } from '../png/decode-png';
import { pngSize } from '../png/png-size';
import type { RgbaPicture } from '../png/png.type';
import { SPRITE_CELL_SIZE, SPRITE_SHEET_WIDTH } from '../sprite-pack.constants';
import { creditOfSprite } from './credit-of-sprite';
import { indexCells } from './index-cells';
import { missingPose } from './missing-pose';
import type { CheckedSprite, SpriteCheckInput } from './sprite-check.type';
import { SpriteRefused } from './sprite-refused';

const drawnCells = (target: SpriteTargetRecord, { cells, palettes }: SpriteReplacement): TargetCell[] => {
  const strange = Object.keys(palettes).find((key) => !target.palettes.some((palette) => palette.id === key));
  if (strange !== undefined) throw new SpriteRefused('unknown-palette', strange);
  const repeated = cells.find((id, at) => cells.indexOf(id) !== at);
  if (repeated !== undefined) throw new SpriteRefused('unknown-cell', repeated);
  return cells.map((id) => {
    const cell = target.cells.find((known) => known.id === id);
    if (!cell) throw new SpriteRefused('unknown-cell', id);
    return cell;
  });
};

const readSheet = async (bytes: Uint8Array | undefined, cells: number): Promise<RgbaPicture> => {
  const width = SPRITE_SHEET_WIDTH;
  const height = Math.max(1, Math.ceil(cells / SPRITE_SHEET_COLUMNS)) * SPRITE_CELL_SIZE;
  const size = bytes ? pngSize(bytes) : null;
  if (!bytes || !size) throw new SpriteRefused('bad-picture');
  if (size.width !== width || size.height !== height || cells === 0) {
    throw new SpriteRefused('wrong-size', `${size.width} x ${size.height}, needs ${width} x ${height}`);
  }
  const picture = await decodePng(bytes, { width, height });
  if (!picture) throw new SpriteRefused('bad-picture');
  return picture;
};

const checkReplacement = async (input: SpriteCheckInput, replacement: SpriteReplacement): Promise<CheckedSprite> => {
  const { packId, content, targets, gamePalettes } = input;
  const target = targets.find((known) => known.id === replacement.target);
  if (!target) throw new SpriteRefused('unknown-target', replacement.target);
  const drawn = drawnCells(target, replacement);
  const colorsOf = (palette: string): readonly string[] => {
    const colors = replacement.palettes[palette] ?? gamePalettes(target.id, palette);
    if (!colors) throw new SpriteRefused('no-palette', palette);
    return colors;
  };
  const picture = replacement.sheet === undefined ? null : await readSheet(content.sheets[replacement.sheet], drawn.length);
  const cells = picture ? indexCells(picture, drawn, colorsOf) : [];
  const pose = missingPose(target, replacement.cells);
  if (pose !== null) throw new SpriteRefused('missing-pose', pose);
  return { packId, target, replacement, cells, credit: creditOfSprite(content.manifest, replacement) };
};

export { checkReplacement };
