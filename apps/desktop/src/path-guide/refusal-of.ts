/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import type { PathNews } from '@app/stores/path-guide-store';
import { LEAST_FIELD } from './path-guide.constants';
import type { PathReply } from './path-guide.type';

const refusalOf = ({ kind }: PathReply, { nodes }: WalkField): PathNews => {
  if (kind !== 'leg') return kind;
  return nodes.length < LEAST_FIELD ? 'no-stand' : 'not-yet';
};

export { refusalOf };
