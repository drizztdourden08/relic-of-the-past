/* @layer bridge-wasm @kind logic */
import { setSpritesBase, setSpritesRevision } from '@rotp/game-data';
import { pngOfItem, sprites as spriteSets } from '@rotp/packs';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { log } from '../../log-bus';
import { shownSpriteSet } from '../../sprites/shown-sprite-set';
import { platformFiles } from '../../storage/platform-files';
import * as spritesStore from '../../storage/sprites-store';
import { itemFileNames } from './item-file-names';
import { NO_KEY } from './sprite-packs.constants';
import type { GameSprites } from './sprite-packs.type';

const shown = { key: NO_KEY, turn: 0, last: Promise.resolve() };

const publish = async (romFile: string, set: string | null): Promise<void> => {
  shownSpriteSet.show(romFile, set);
  const store = useSpriteAvailabilityStore.getState();
  setSpritesBase(await spritesStore.getSpritesBaseUrl(shownSpriteSet.of(romFile)));
  setSpritesRevision(store.revision + 1);
  store.noteSpritesRewritten();
};

const keyOf = (romFile: string, items: GameSprites['items']): string =>
  (items.length === 0 ? NO_KEY : [romFile, ...items.map(({ files, colors, pixels }) => [files, colors, pixels].join())].join('\n'));

const change = async (romFile: string, { items }: GameSprites): Promise<void> => {
  const wanted = keyOf(romFile, items);
  if (wanted === shown.key) return;
  shown.key = wanted;
  const files = platformFiles();
  if (wanted === NO_KEY) {
    await publish(romFile, null);
    await spriteSets.undress(files, romFile);
    return;
  }
  shown.turn += 1;
  const pictures = items.flatMap((item) => {
    const bytes = pngOfItem(item);
    return itemFileNames(item.files).map((name) => ({ name, bytes }));
  });
  await publish(romFile, await spriteSets.dress(files, { romFile, pictures, turn: shown.turn }));
};

const showItemPictures = (romFile: string, sprites: GameSprites): Promise<void> => {
  shown.last = shown.last.then(() => change(romFile, sprites)).catch((err: unknown) => {
    log.error(`[SpritePacks] The item pictures could not be shown: ${err instanceof Error ? err.message : err}`);
  });
  return shown.last;
};

export { showItemPictures };
