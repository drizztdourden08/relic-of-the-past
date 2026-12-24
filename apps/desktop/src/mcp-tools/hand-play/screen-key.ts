/* @layer renderer-app @kind logic */
import type { TeleportReport } from '@rotp/game-core';

const screenKey = ({ indoors, index }: TeleportReport): string => (indoors ? `room:${index}` : `area:${index}`);

export { screenKey };
