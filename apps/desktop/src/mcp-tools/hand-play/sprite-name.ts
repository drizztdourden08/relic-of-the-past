/* @layer renderer-app @kind logic */
import { getActorByGameId } from '@rotp/game-data';

const spriteName = (type: number): string | null => getActorByGameId({ spriteType: type })?.name ?? null;

export { spriteName };
