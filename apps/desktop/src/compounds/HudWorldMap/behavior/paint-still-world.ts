/* @layer renderer-hud @kind logic */
import type { WorldMapPicture, WorldMapSight } from '@rotp/game-core';

const paintStillWorld = (ctx: CanvasRenderingContext2D, picture: WorldMapPicture, sight: WorldMapSight): void => {
  const { width, height } = ctx.canvas;
  const sheet = new OffscreenCanvas(picture.size, picture.size);
  sheet.getContext('2d')?.putImageData(new ImageData(picture.colours, picture.size, picture.size), 0, 0);
  const wide = (sight.tall * width) / height;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheet, sight.x - wide / 2, sight.y - sight.tall / 2, wide, sight.tall, 0, 0, width, height);
};

export { paintStillWorld };
