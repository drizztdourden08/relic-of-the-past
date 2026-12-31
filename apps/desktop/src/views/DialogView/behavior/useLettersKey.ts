/* @layer renderer-hud @kind hook */
import { dialogFontGeneration } from '@rotp/game-core';
import { useFedCoreStore } from '@app/stores/fed-core-store';

const useLettersKey = (isActive: boolean): string => {
  const fed = useFedCoreStore((s) => s.fed?.lettersKey);
  return `${fed ?? ''}:${isActive ? dialogFontGeneration() : 0}`;
};

export { useLettersKey };
