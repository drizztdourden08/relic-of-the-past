/* @layer renderer-app @kind logic */
import type { WayBlocker } from '@rotp/navigation';

const blockerText = ({ kind, position, needs, opens }: WayBlocker): string => {
  const how = [needs ? `needs ${needs}` : null, opens].filter((part) => part !== null).join('; ');
  return `${kind} at ${position.x},${position.y}${how ? ` (${how})` : ''}`;
};

export { blockerText };
