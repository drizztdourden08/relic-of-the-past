/* @layer electron-main @kind constants */
import type { PackReviews } from '@app/ipc';

const REVIEW_RIGHT = 'review';

const NOT_A_REVIEWER: PackReviews = { isReviewer: false, waiting: 0 };

export { REVIEW_RIGHT, NOT_A_REVIEWER };
