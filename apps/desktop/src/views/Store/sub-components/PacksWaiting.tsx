/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { openReviewPage, usePacksWaiting } from '@app/pack-reviews';

const PacksWaiting = () => {
  const t = useT();
  const waiting = usePacksWaiting();
  if (waiting === 0) return null;
  return (
    <Flex>
      <Button variant="secondary" size="sm" onClick={openReviewPage}>{t('views-store:review.waiting', { count: waiting })}</Button>
    </Flex>
  );
};

export { PacksWaiting };
