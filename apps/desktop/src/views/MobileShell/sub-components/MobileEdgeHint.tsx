/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { EdgeSwipeHint } from '@app/compounds/EdgeSwipeHint';

const MobileEdgeHint = () => {
  const t = useT();
  return <EdgeSwipeHint startLabel={t('views-mobile-shell:hint.home')} endLabel={t('views-mobile-shell:hint.menu')} />;
};

export { MobileEdgeHint };
