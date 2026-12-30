/* @layer renderer-lib @kind logic */
import { wasmGetHeroPose } from '@rotp/game-core';
import type { HeroPoseKind } from '@rotp/game-core';
import type { HeroPicture } from './hero-picture.type';
import { pictureEdges } from './picture-edges';
import { pieceSpots } from './piece-spots';

const createHeroPictures = (): ((kind: HeroPoseKind, step: number) => HeroPicture | null) => {
  const known = new Map<string, HeroPicture>();
  return (kind, step) => {
    const key = `${kind}|${step}`;
    const ready = known.get(key);
    if (ready) return ready;
    const pose = wasmGetHeroPose(kind, step);
    if (!pose) return null;
    const picture = { side: pose.side, at: pose.at, colors: pose.colors, spots: pieceSpots(pose), ...pictureEdges(pose) };
    known.set(key, picture);
    return picture;
  };
};

export { createHeroPictures };
