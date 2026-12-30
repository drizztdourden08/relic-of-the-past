/* @layer renderer-lib @kind logic */
import type { TrackerTells } from '@rotp/randomizer';

const hidesItems = (tells: TrackerTells): boolean => tells === 'places' || tells === 'counts';

export { hidesItems };
