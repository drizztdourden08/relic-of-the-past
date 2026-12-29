/* @layer renderer-app @kind logic */
import type { PlacedObject, ScreenShadowData } from '@rotp/game-core';
import { freeId } from './free-id';

const placeObject = (screen: ScreenShadowData, spot: Omit<PlacedObject, 'id'>): { screen: ScreenShadowData; id: string } => {
  const id = freeId('placed', screen.placed);
  return { id, screen: { ...screen, placed: [...screen.placed, { ...spot, id }] } };
};

export { placeObject };
