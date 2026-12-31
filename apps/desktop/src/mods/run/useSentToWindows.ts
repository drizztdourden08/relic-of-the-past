/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { handleWidgetAction, shareWithWidgets } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { MOD_PAGE_ACTION, MOD_SENT_SLICE } from './mod-relay.constants';
import type { PageWord } from './mod-relay.type';
import { runningMods } from './running-mods';

const hearPage = ({ modId, page, value }: PageWord): void => {
  runningMods.get(modId)?.box?.tell({ kind: 'page', page, value });
};

const useSentToWindows = (): void => {
  useEffect(() => shareWithWidgets(useModsStore, { kind: MOD_SENT_SLICE, pick: ({ sent }) => sent }), []);
  useEffect(() => handleWidgetAction<PageWord>(MOD_PAGE_ACTION, hearPage), []);
};

export { useSentToWindows };
