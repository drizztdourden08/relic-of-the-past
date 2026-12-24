/* @layer renderer-lib @kind logic */
import { writeJson } from '@drizztdourden08/brock-core';
import { issueInEnglish, tryLoadLayout } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { activeProfileId } from '../active-profile';
import { layoutFiles } from './layout-files';

const writeCustomLayouts = async (documents: readonly HudLayout[]): Promise<void> => {
  const profileId = await activeProfileId();
  if (!profileId) return;
  const checked = documents.map((doc) => {
    const loaded = tryLoadLayout(doc);
    if (loaded.ok) return loaded.doc;
    const lines = loaded.errors.map((issue) => `  - ${issueInEnglish(issue)}`);
    throw new Error([`'${doc.id}' cannot be saved:`, ...lines].join('\n'));
  });
  await writeJson(layoutFiles.store(), layoutFiles.documentsPath(profileId), checked);
};

export { writeCustomLayouts };
