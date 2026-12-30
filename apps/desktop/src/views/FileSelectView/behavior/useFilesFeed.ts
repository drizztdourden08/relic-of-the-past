/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import { useProfiles } from '@drizztdourden08/brock-react';
import { createFilesReader, isFileSelect } from '@app/file-select';
import { playedLanguage } from '@app/profiles/played-language';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { LOADING_MODULE } from '../FileSelectView.constants';

const useFilesFeed = (isHosted: boolean): void => {
  const module = useGameUIStore((s) => s.gameMode.mainModule);
  const isFed = useFedCoreStore((s) => s.fed !== null);
  const { active } = useProfiles();
  const language = useRef<string | null>(null);
  language.current = active ? playedLanguage(active.language) : null;
  const isOpen = isHosted && !isFed && isFileSelect(module);
  const isLoading = module === LOADING_MODULE;

  useEffect(() => {
    if (!isOpen) return undefined;
    const read = createFilesReader(() => language.current);
    let raf = 0;
    const tick = (): void => {
      raf = requestAnimationFrame(tick);
      const view = read();
      if (view && view !== useFileSelectStore.getState().view) useFileSelectStore.getState().show(view);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && !isLoading && !isFed) useFileSelectStore.getState().close();
  }, [isFed, isLoading, isOpen]);
};

export { useFilesFeed };
