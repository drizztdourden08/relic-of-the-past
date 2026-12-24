/* @layer shared-storage @kind logic */
import type { HudPackManifest } from '@rotp/hub-contracts';

const pictureFilesOf = ({ glyphSets }: HudPackManifest): string[] =>
  [...new Set(glyphSets.flatMap(({ pictures }) => Object.values(pictures)))];

export { pictureFilesOf };
