/* @layer renderer-components @kind logic */
import { KEY_PARAM, PREVIEW_PARAM } from '@rotp/stream-views';
import type { ServerStatus, StreamAddress } from '@rotp/stream-views';
import { HIDDEN } from '../StreamViews.constants';
import type { LinkInput, NetworkLink, RouteLinks } from '../StreamViews.type';

const networkLinkOf = (address: StreamAddress, { path, key, streamer }: LinkInput): NetworkLink => {
  const origin = streamer ? HIDDEN : address.origin;
  return {
    shown: `${origin}${path}?${KEY_PARAM}=${HIDDEN}`,
    text: `${address.origin}${path}?${KEY_PARAM}=${key}`,
    refused: !address.listening,
  };
};

const routeLinksOf = (status: ServerStatus, input: LinkInput): RouteLinks => ({
  local: status.address === null ? null : `${status.address}${input.path}`,
  preview: status.address === null ? null : `${status.address}${input.path}?${PREVIEW_PARAM}=1`,
  network: status.network.on ? status.network.addresses.map((address) => networkLinkOf(address, input)) : [],
});

export { routeLinksOf };
