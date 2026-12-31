/* @layer renderer-app @kind logic */
import type { ContentKind, ModContent } from '@rotp/mods';

const modPackIds = (contents: readonly ModContent[], kind: ContentKind): string[] =>
  contents.flatMap(({ packs }) => packs.filter((pack) => pack.kind === kind).map(({ id }) => id)).reverse();

export { modPackIds };
