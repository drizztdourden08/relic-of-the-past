/* @layer shared-game @kind logic */
import { plainQuarterMagicLines, quarterMagicText } from '@rotp/asset-extraction';
import { nameCatalog } from '../names/catalog/name-catalog';
import { fontReader } from '../names/fit/font-reader';
import { japaneseReader } from '../names/fit/japanese-reader';
import { strangeLetters } from '../names/fit/strange-letters';
import { writableIndex } from '../names/fit/writable-index';
import { rulesFor } from '../names/grammar/rules-for';
import { layerNames } from '../names/resolve/layer-names';
import { nameText } from '../names/resolve/name-text';
import { parseTokens } from '../tokens/parse-tokens';
import { serializeTokens } from '../tokens/serialize-tokens';
import type { Token } from '../types';
import type { QuarterMagicTextsParams } from './compile.type';
import { wrapOverflow } from './wrap-overflow';

const quarterMagicTexts = ({ set, packs, language, metrics }: QuarterMagicTextsParams): string[] => {
  const { lines, names } = quarterMagicText(language);
  const plain = plainQuarterMagicLines(language);
  const reader = metrics === null ? japaneseReader : fontReader(metrics);
  const index = writableIndex(layerNames({ catalog: nameCatalog.all(), set, packs }), reader);
  const rules = rulesFor(set.base);

  const written = (token: Token): Token => {
    if (token.t !== 'ref') return token;
    const isOwn = (index.get(token.key)?.layers[0]?.source.from ?? 'original') !== 'original';
    const text = isOwn ? nameText(index, token, rules) : null;
    const isUsable = text !== null && strangeLetters(text, reader).length === 0;
    return { t: 'text', v: isUsable ? text : names[token.key] ?? '' };
  };

  return lines.map((line, at) => {
    const tokens = parseTokens(line).map(written);
    const fitted = metrics === null ? tokens : wrapOverflow(tokens, metrics);
    return fitted === null ? plain[at] ?? '' : serializeTokens(fitted);
  });
};

export { quarterMagicTexts };
