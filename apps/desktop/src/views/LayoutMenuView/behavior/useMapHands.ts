/* @layer renderer-hud @kind hook */
import { useRef, useState } from 'react';
import { createMapHands } from './create-map-hands';
import type { MapHands, MapHandsInput } from './map-hands.type';

const useMapHands = (input: MapHandsInput): MapHands => {
  const live = useRef(input);
  live.current = input;
  const [hands] = useState(() => createMapHands(() => live.current));

  return hands;
};

export { useMapHands };
