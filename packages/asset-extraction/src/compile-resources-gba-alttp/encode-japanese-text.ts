/* @layer shared-asset-extraction @kind logic */
import { encodeForCore } from '../japanese/text/encode-for-core';
import { DOTS, DOTS_GLYPH, PALACE_JAPANESE_LINES } from './palace-japanese-lines.constants';

const encodeJapaneseText = (messageCount: number): Buffer[] =>
  Array.from({ length: messageCount }, (_, id) => {
    const line = PALACE_JAPANESE_LINES.get(id) ?? '';
    return Buffer.from(encodeForCore(line.replaceAll(DOTS, DOTS_GLYPH)));
  });

export { encodeJapaneseText };
