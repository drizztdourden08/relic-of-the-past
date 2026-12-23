/* @layer renderer-components @kind logic */
import type { RootPath } from '../layout-roots';

const rootKeyOf = (page: RootPath): string => [...page, 'root'].join('.');

export { rootKeyOf };
