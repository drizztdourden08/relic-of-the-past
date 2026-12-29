/* @layer packages @kind types */
interface WorldInput {
  gameName: string;
  appVersion: string;
  apworld: { folder: string; version: string };
}

interface WorldLabel {
  label: string;
  description?: string;
}

interface WorldReport extends WorldLabel {
  index: number;
  kind: 'count';
}

interface WorldPlay {
  play: 'race' | 'seek';
  rooms: readonly 'self'[];
  finish?: WorldLabel;
  reports: readonly WorldReport[];
}

interface ArchipeliaWorldFile {
  format: 1;
  game: { id: string; name: string; version: string };
  protocol: { versions: readonly number[]; capabilities: readonly string[] };
  plays: readonly WorldPlay[];
  facts: readonly (WorldLabel & { name: string })[];
  apworld: WorldInput['apworld'];
  data: { label: string; maxBytes: number };
}

export type { ArchipeliaWorldFile, WorldInput, WorldPlay };
