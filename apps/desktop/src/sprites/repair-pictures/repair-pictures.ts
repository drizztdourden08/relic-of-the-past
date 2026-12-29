/* @layer renderer-lib @kind logic */
import { getSpritesBase } from '@rotp/game-data';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import './repair-pictures.css';

const pictureOf = ({ target }: Event): HTMLImageElement | null => (target instanceof HTMLImageElement ? target : null);

const hideBroken = (event: Event): void => {
  const picture = pictureOf(event);
  if (picture !== null && picture.alt === '') picture.dataset.broken = '';
};

const showLoaded = (event: Event): void => {
  const picture = pictureOf(event);
  if (picture !== null) delete picture.dataset.broken;
};

const loadAgain = (): void => {
  const base = getSpritesBase();
  for (const picture of document.querySelectorAll<HTMLImageElement>('img[data-broken]')) {
    if (picture.src.includes(base)) picture.setAttribute('src', picture.src);
  }
};

const installPictureRepair = (): void => {
  document.addEventListener('error', hideBroken, true);
  document.addEventListener('load', showLoaded, true);
  useSpriteAvailabilityStore.subscribe((now, before) => {
    if (now.revision !== before.revision || (now.available && !before.available)) loadAgain();
  });
};

export { installPictureRepair };
