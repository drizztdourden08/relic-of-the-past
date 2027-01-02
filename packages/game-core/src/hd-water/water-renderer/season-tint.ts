/* @layer bridge-wasm @kind logic */
import { seasonNow } from '../../seasons/season-now';

const seasonTint = (): readonly [autumn: number, cover: number, spring: number, isDark: number] => {
  const { autumn, cover, spring, isDark } = seasonNow.get();
  return [autumn, cover, spring, Number(isDark)];
};

export { seasonTint };
