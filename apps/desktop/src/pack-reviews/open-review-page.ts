/* @layer renderer-app @kind logic */
import { openExternal } from '@drizztdourden08/brock-react';
import { STORE_REVIEW_URL } from '@rotp/hub-client';

const openReviewPage = (): void => { openExternal(STORE_REVIEW_URL); };

export { openReviewPage };
