/* @layer bridge-wasm @kind logic */
import { encodeForCore } from '@rotp/asset-extraction';
import { HIGHLIGHT_KIND, isHighlightMarker } from '../../receipt-text/highlight-markup';
import { US_HIGHLIGHT_BYTE } from './highlight-bytes.constants';

const encodeJapaneseLine = (text: string): Uint8Array => {
  const bytes: number[] = [];
  let run = '';
  const flush = (): void => {
    bytes.push(...encodeForCore(run));
    run = '';
  };
  for (const ch of text) {
    const kind = isHighlightMarker(ch) ? HIGHLIGHT_KIND.get(ch) : undefined;
    if (kind === undefined) run += ch;
    else { flush(); bytes.push(US_HIGHLIGHT_BYTE + kind); }
  }
  flush();
  return new Uint8Array(bytes);
};

export { encodeJapaneseLine };
