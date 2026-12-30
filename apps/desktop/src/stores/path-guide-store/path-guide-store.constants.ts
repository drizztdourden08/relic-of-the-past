/* @layer renderer-stores @kind constants */
import type { PathGuideShown, PathNewsFacts } from './path-guide-store.type';

const NO_FACTS: PathNewsFacts = { screens: 0, palace: null };

const NOTHING: PathGuideShown = { target: null, trick: null, news: 'none', ...NO_FACTS };

export { NO_FACTS, NOTHING };
