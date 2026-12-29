/* @layer packages @kind logic */
import type { OwnPlace, RacePlace } from './race-places.type';

const checksOf = ({ done }: RacePlace): number => done ?? 0;

const ownPlaceOf = (places: readonly RacePlace[]): OwnPlace | null => {
  const me = places.find(({ isMe }) => isMe);
  if (me === undefined || me.place === null) return null;
  const racing = places.filter(({ state }) => state === 'running' || state === 'paused');
  const others = racing.filter(({ isMe }) => !isMe).sort((left, right) => checksOf(right) - checksOf(left));
  const ahead = others.filter((other) => checksOf(other) > checksOf(me)).at(-1);
  const rival = ahead ?? others[0];
  return {
    place: me.place,
    racers: places.filter(({ state }) => state !== 'removed').length,
    gap: rival === undefined || me.state === 'finished' ? null : { name: rival.name, checks: checksOf(me) - checksOf(rival) },
  };
};

export { ownPlaceOf };
