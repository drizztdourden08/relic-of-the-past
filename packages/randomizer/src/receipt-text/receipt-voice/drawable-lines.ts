/* @layer shared-game @kind logic */
import { stripHighlight } from '@rotp/game-core';
import type { ReceiptVoice } from './receipt-voice.type';

const drawableLines = (lines: readonly string[], voice: ReceiptVoice): readonly string[] => {
  const { draws } = voice;
  if (draws === undefined) return lines;
  const kept = lines.filter((line) => draws(stripHighlight(line)));
  return kept.length > 0 ? kept : lines.slice(-1);
};

export { drawableLines };
