/* @layer renderer-lib @kind logic */
import type { ServerStrategy } from './lobby-server-of.type';
import { remoteAddressOf } from './remote-address-of';
import { typedAddressOf } from './typed-address-of';

const typedServerOf: ServerStrategy = (draft) => remoteAddressOf(typedAddressOf(draft));

export { typedServerOf };
