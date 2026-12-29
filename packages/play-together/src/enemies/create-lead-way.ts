/* @layer shared-together @kind logic */
import { createFollowSide } from './create-follow-side';
import { createLeadSide } from './create-lead-side';
import { GONE_FRAMES } from './enemies.constants';
import type { EnemyWay, EnemyWaySetup } from './enemies.type';
import { followMessage } from './follow-message';
import { leadMessage } from './lead-message';

const createLeadWay = (setup: EnemyWaySetup): EnemyWay => {
  const counts = { blows: 0, refused: 0, corrections: 0, jumps: 0, differences: 0 };
  const lead = createLeadSide(setup, counts);
  let follow = createFollowSide(setup);
  let isLeading = setup.isFirst;
  let term = 0;
  let silent = 0;

  const partnerLeft = (): void => {
    if (isLeading) lead.partnerLeft();
    else follow.takeOver();
    term += isLeading ? 0 : 1;
    isLeading = true;
  };

  return {
    step: () => {
      const own = setup.core.player();
      if (own === null) return;
      silent += 1;
      if (silent === GONE_FRAMES) partnerLeft();
      if (isLeading) lead.step(own, term);
      else follow.step(own);
    },
    hear: (bytes) => {
      const fromFollower = isLeading ? followMessage.unpack(bytes) : null;
      const fromLeader = leadMessage.unpack(bytes);
      if (fromFollower !== null) lead.hear(fromFollower);
      if (fromLeader !== null && isLeading && fromLeader.term > term) {
        isLeading = false;
        follow = createFollowSide(setup);
      }
      if (fromLeader !== null && !isLeading) {
        term = fromLeader.term;
        follow.hear(fromLeader);
      }
      if (fromFollower !== null || fromLeader !== null) silent = 0;
    },
    partnerLeft,
    counts: () => counts,
  };
};

export { createLeadWay };
