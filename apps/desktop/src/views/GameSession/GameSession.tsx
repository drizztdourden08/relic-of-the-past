/* @layer renderer-app @kind component */
import { useWindowKind } from '@drizztdourden08/brock-react';
import { ViewStorageProvider } from '@drizztdourden08/tessera/data';
import { useOptionTextBridge } from '@app/shell/option-text-bridge';
import { useTextBridge } from '@app/shell/text-bridge-hook';
import { useJapaneseGraphicsRefresh } from '@app/hooks/useJapaneseGraphicsRefresh';
import { useSecondCartridgeRefresh } from '@app/hooks/useSecondCartridgeRefresh';
import { useLanguageGraphicsRefresh } from '@app/hooks/useLanguageGraphicsRefresh';
import { useModsRuntime } from '@app/mods/run/useModsRuntime';
import { MainWindowSession } from './sub-components/MainWindowSession';
import { DATA_VIEW_STORAGE } from './GameSession.constants';
import type { GameSessionProps } from './GameSession.type';

const GameSession = (props: GameSessionProps) => {
  const { children } = props;
  useOptionTextBridge();
  useTextBridge();
  useJapaneseGraphicsRefresh();
  useSecondCartridgeRefresh();
  useLanguageGraphicsRefresh();
  useModsRuntime();
  const kind = useWindowKind();
  return (
    <ViewStorageProvider value={DATA_VIEW_STORAGE}>
      {kind.kind === 'main' ? <MainWindowSession>{children}</MainWindowSession> : children}
    </ViewStorageProvider>
  );
};

export { GameSession };
