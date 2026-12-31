/* @layer renderer-stores @kind constants */
import type { PathGuideShown, PathNewsFacts } from './path-guide-store.type';

const NO_FACTS: PathNewsFacts = { screens: 0, palace: null, trick: null, landing: null, hiddenBy: null, step: null, hasWay: false };

const NOTHING: PathGuideShown = { target: null, tricks: '', news: 'none', ...NO_FACTS };

export { NO_FACTS, NOTHING };
