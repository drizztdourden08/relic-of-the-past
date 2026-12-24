/* @layer shared-storage @kind logic */
import { writeJson } from '@drizztdourden08/brock-core';
import type { FileStore } from '@drizztdourden08/brock-core';
import { HUD_PACK_FILES } from '@rotp/hub-contracts';
import type { HudPackContent } from '../hud-pack.type';
import { hudPackPath } from './hud-pack-path';

const writeParts = async (files: FileStore, id: string, content: HudPackContent): Promise<void> => {
  const { manifest, layout, pictures, license } = content;
  await files.mkdir(hudPackPath(id));
  if (pictures.size > 0) await files.mkdir(hudPackPath(id, HUD_PACK_FILES.glyphs.slice(0, -1)));
  for (const [file, bytes] of pictures) await files.writeBytes(hudPackPath(id, `${HUD_PACK_FILES.glyphs}${file}`), bytes);
  await writeJson(files, hudPackPath(id, HUD_PACK_FILES.layout), layout);
  if (license !== '') await files.writeText(hudPackPath(id, HUD_PACK_FILES.license), license);
  await writeJson(files, hudPackPath(id, HUD_PACK_FILES.manifest), { ...manifest, id });
};

const saveHudPack = async (files: FileStore, id: string, content: HudPackContent): Promise<void> => {
  try {
    await writeParts(files, id, content);
  } catch (err) {
    await files.remove(hudPackPath(id)).catch(() => undefined);
    throw err;
  }
};

export { saveHudPack };
