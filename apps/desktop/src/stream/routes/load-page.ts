/* @layer renderer-app @kind logic */
import { lazy } from 'react';
import type { RoutePage } from '../stream.type';

const loadPage = (load: () => Promise<RoutePage>): RoutePage => lazy(async () => {
  const page = await load();
  await import('./page-sheets');
  return { default: page };
});

export { loadPage };
