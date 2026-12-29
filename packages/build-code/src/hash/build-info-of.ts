/* @layer packages @kind logic */
import { shortCode } from '@rotp/run-record';
import type { RunBuild } from '@rotp/run-record';
import type { BuildInfo, BuildState } from '../build.type';

const buildInfoOf = (build: RunBuild, state: BuildState): BuildInfo => ({
  ...build,
  code: build.hash === null ? null : shortCode(build.hash),
  state,
});

export { buildInfoOf };
