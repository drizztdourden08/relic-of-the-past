/* @layer packages @kind logic */
import { PAGE_CALL_RE, PAGE_RE } from './app-calls-now.constants';

const pageCallsNow = (html: string): string[] => {
  const page = PAGE_RE.exec(html)?.[1];
  if (page === undefined) throw new Error('The closed page makes the object "page" in another way now.');
  return [...page.matchAll(PAGE_CALL_RE)].map(([, name = '']) => name);
};

export { pageCallsNow };
