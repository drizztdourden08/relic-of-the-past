/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { getSpritesBase } from '@rotp/game-data';
import type { DialogFrame } from '@rotp/game-data';
import { activeAlphabet } from '@rotp/game-core';
import type { DialogBoxSettings } from '@app/stores/dialog-settings-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { pickerItemSprite } from '@app/views/DialogView/behavior/picker-item-sprite';
import { useHighlightLook } from '@app/views/DialogView/behavior/useHighlightLook';
import type { DialogContent } from '@app/views/DialogView/DialogView.type';
import { NO_PROMPTS } from '../stream.constants';
import { useGlyphSheet } from './useGlyphSheet';

const useFeedDialogContent = (frame: DialogFrame, look: DialogBoxSettings): DialogContent => {
  const inventory = useGameUIStore((s) => s.inventory);
  const equipment = useGameUIStore((s) => s.equipment);
  const atlas = useGlyphSheet();
  const alphabet = useMemo(() => activeAlphabet(), []);
  const highlight = useHighlightLook({ frame, primary: look.highlightPrimary, secondary: look.highlightSecondary });
  const itemSprite = frame.wait === 'item' ? pickerItemSprite(frame.choice, inventory, equipment) : null;

  return { atlas, alphabet, lang: undefined, highlight, spritesBase: getSpritesBase(), prompts: NO_PROMPTS, itemSprite };
};

export { useFeedDialogContent };
