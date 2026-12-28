/* @layer shared-storage @kind logic */
import { bxelDrawing } from './bxel-drawing';
import { bxelId } from './bxel-id';
import type { BxelLinkPicture } from './bxel-link.type';
import { bxelPalette } from './bxel-palette';
import type { BxelEntries, BxelSprite } from './bxel.type';
import { pictureSlots } from './picture-slots';
import { picturesOfTarget } from './pictures-of-target';
import { slotSpans } from './slot-spans';
import { tagsOfTarget } from './tags-of-target';

const bxelDocument = ({ target, cells, palettes }: BxelSprite, name: string) => {
  const pictures = picturesOfTarget(target);
  const spans = slotSpans(target);
  const { links, palette } = bxelPalette(name, palettes, spans);
  const left = Math.min(...pictures.map(({ layout }) => layout.left));
  const top = Math.min(...pictures.map(({ layout }) => layout.top));
  const width = Math.max(...pictures.map(({ layout }) => layout.left + layout.width)) - left;
  const height = Math.max(...pictures.map(({ layout }) => layout.top + layout.height)) - top;

  const cels: BxelEntries = {};
  const drawings = new Map(pictures.map((picture, at) => {
    const drawing = bxelDrawing(picture, `${name}_${at + 1}`, palette.id, 1);
    cels[drawing.entry] = pictureSlots({ target, layout: picture.layout, cells, spans });
    return [picture.pose, drawing.sprite] as const;
  }));

  const linked: BxelLinkPicture[] = [];
  const tags = tagsOfTarget(target, pictures).map((tag) => ({
    name: tag.name,
    frames: tag.steps.map(({ picture: { pose, layout }, durationMs }) => {
      const id = bxelId('frame');
      linked.push({ frameId: id, pose });
      const offset = { x: layout.left - left, y: layout.top - top };
      return { id, spriteId: drawings.get(pose)?.id ?? null, clip: null, durationMs, offset, pivot: null };
    }),
  }));

  const animation = {
    id: bxelId('animation'),
    name,
    bankId: palette.id,
    width,
    height,
    anchor: { x2: 0, y2: 0 },
    loop: { direction: 'forward', repeat: 0 },
    directions: 'none',
    directionPattern: '{tag}_{facing}',
    frames: tags.flatMap(({ frames }) => frames),
    tags: tags.map(({ name: tagName, frames }) => ({
      kind: 'span', id: bxelId('pose'), name: tagName, from: frames[0]?.id, to: frames.at(-1)?.id, direction: 'forward', repeat: 0,
    })),
  };
  const used = new Set(animation.frames.map(({ spriteId }) => spriteId));
  const sprites = [...drawings.values()].filter(({ id }) => used.has(id));
  return { document: { animation, sprites, palette, presets: [] }, cels, pictures: linked, palettes: links };
};

export { bxelDocument };
