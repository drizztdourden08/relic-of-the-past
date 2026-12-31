/* @layer renderer-app @kind logic */
import { nav, widgets } from '@drizztdourden08/brock-react';
import type { FoundMod } from '@rotp/mods';
import { modHubId } from './mod-hub-id';
import { modPageId } from './mod-page-id';

const openModPage = ({ id, manifest }: FoundMod, pageId: string): void => {
  const page = manifest.adds.pages.find((one) => one.id === pageId);
  if (page === undefined) throw new Error(`mod.json has no page "${pageId}".`);
  if (page.as === 'window') widgets.open(modPageId(id, pageId));
  else nav.open(`${modHubId(id)}/${pageId}`);
};

export { openModPage };
