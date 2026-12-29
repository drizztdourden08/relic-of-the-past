/* @layer package @kind logic */
import type { Place } from '../found/place.type';

const placeKeyOf = ({ world, screen, entrance }: Place): string => [world, screen, ...(entrance === null ? [] : [entrance])].join(':');

export { placeKeyOf };
