/* @layer renderer-components @kind logic */
import { gameIdLabel, screenForGameId } from '@rotp/game-data';
import { screenName } from '@app/game/record-text';

const areaName = (screen: number): string => {
  const gameId = { kind: 'overworld', screen } as const;
  const record = screenForGameId(gameId);
  return (record ? screenName(record) : undefined) ?? gameIdLabel(gameId);
};

export { areaName };
