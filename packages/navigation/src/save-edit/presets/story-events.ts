/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';

const isStoryEvent = ({ kind, eventGroup }: CheckRecord): boolean => kind === 'event' && (eventGroup ?? 'story') === 'story';

const storyEvents = (): readonly CheckRecord[] => all('check').filter(isStoryEvent);

export { storyEvents };
