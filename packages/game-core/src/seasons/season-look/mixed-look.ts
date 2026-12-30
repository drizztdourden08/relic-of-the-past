/* @layer bridge-wasm @kind logic */
import type { SeasonShares } from '../season-calendar';
import { DARK_LOOKS, LIGHT_LOOKS, PLAIN_LOOK } from './season-look.constants';
import type { SeasonLook, Tint } from './season-look.type';

const mixedTint = (base: Tint, parts: readonly { tint: Tint; share: number }[]): Tint => {
  const channel = (at: 0 | 1 | 2): number => parts.reduce((sum, { tint, share }) => sum + (tint[at] - 1) * share, base[at]);
  return [channel(0), channel(1), channel(2)];
};

const mixedLook = (shares: SeasonShares, isDark: boolean): SeasonLook => {
  const looks = isDark ? DARK_LOOKS : LIGHT_LOOKS;
  const parts = (['autumn', 'winter', 'spring'] as const).map((name) => ({ look: looks[name], share: shares[name] }));
  return {
    gain: mixedTint(PLAIN_LOOK.gain, parts.map(({ look, share }) => ({ tint: look.gain, share }))),
    shade: mixedTint(PLAIN_LOOK.shade, parts.map(({ look, share }) => ({ tint: look.shade, share }))),
    saturation: parts.reduce((sum, { look, share }) => sum + (look.saturation - 1) * share, PLAIN_LOOK.saturation),
  };
};

export { mixedLook };
