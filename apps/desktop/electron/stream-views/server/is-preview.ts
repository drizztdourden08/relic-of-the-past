/* @layer electron-main @kind logic */
import type { IncomingMessage } from 'http';
import { PREVIEW_PARAM } from '@rotp/stream-views';
import { readTarget } from './request-facts';
import type { ListenerScope } from './server-state.type';

const isPreview = (request: IncomingMessage, { from }: ListenerScope): boolean =>
  from === 'this-computer' && readTarget(request)?.url.searchParams.has(PREVIEW_PARAM) === true;

export { isPreview };
