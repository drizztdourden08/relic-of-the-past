/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { copyRefusal } from '@rotp/hub-contracts';
import type { HudLayout } from '@rotp/hud';
import { copySourceOf } from '../hud-copy/copy-source-of';

const exportRefusal = async (layout: HudLayout): Promise<Message | null> => {
  const source = await copySourceOf(layout);
  if (!source) return null;
  return copyRefusal(source.license) ?? msg('hud-editor:packs.export-needs-own');
};

export { exportRefusal };
