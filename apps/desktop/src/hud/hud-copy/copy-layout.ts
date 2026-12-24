/* @layer renderer-lib @kind logic */
import { copyRefusal } from '@rotp/hub-contracts';
import type { HudLayout } from '@rotp/hud';
import { LocalizedError } from '@app/storage/localized-error';
import { adoptGlyphSets } from '../hud-pack-actions';
import { forkLayout } from '../layout-document-io';
import { copySourceOf } from './copy-source-of';

const copyLayout = async (layout: HudLayout, name: string): Promise<HudLayout> => {
  const source = await copySourceOf(layout);
  const refusal = source ? copyRefusal(source.license) : null;
  if (refusal) throw new LocalizedError(refusal);
  return adoptGlyphSets(forkLayout(source ? { ...layout, credit: source.credit } : layout, name));
};

export { copyLayout };
