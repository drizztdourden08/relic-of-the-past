/* @layer renderer-lib @kind logic */
import { MAX_SPRITE_PREVIEWS, SPRITE_PACK_FILES } from '@rotp/hub-contracts';
import type { SpritePackContent } from '@rotp/packs';
import type { StudioPreview } from './sprite-pack-host.type';

const withPreviews = (content: SpritePackContent, pictures: readonly StudioPreview[]): SpritePackContent => {
  if (pictures.length === 0) return content;
  const previews = Object.fromEntries(
    pictures.slice(0, MAX_SPRITE_PREVIEWS).map(({ bytes }, at) => [`${SPRITE_PACK_FILES.previews}${at + 1}.png`, bytes]),
  );
  return { ...content, previews, manifest: { ...content.manifest, previews: Object.keys(previews) } };
};

export { withPreviews };
