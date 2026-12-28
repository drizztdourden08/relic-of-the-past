/* @layer store-site @kind component */
import { SettingsSection } from '@drizztdourden08/tessera/composites';
import { StatRow, formatDate } from '@drizztdourden08/tessera/primitives';
import type { KindFacts } from '@rotp/hub-contracts';
import { ENGLISH_PACK_WORDS } from '@rotp/design/packs';
import { formatBytes } from '@rotp/hub-client';
import { ReviewChip } from '../../../components/ReviewChip/ReviewChip';
import type { FactRow, VersionDetailsProps } from './VersionDetails.type';

const yesNo = (value: boolean) => (value ? 'yes' : 'no');

const orDash = (value: string) => value || '-';

const factRows = (facts: KindFacts): FactRow[] => {
  switch (facts.kind) {
    case 'music': return [
      { label: 'title', value: facts.title },
      { label: 'tracks', value: String(facts.trackCount) },
      { label: 'sounds', value: String(facts.soundCount) },
      { label: 'files', value: facts.fileCount === null ? 'not listed' : String(facts.fileCount) },
      { label: 'deluxe', value: yesNo(facts.deluxe) },
    ];
    case 'character': return [
      { label: 'title', value: facts.title },
      { label: 'drawn by', value: orDash(facts.author) },
    ];
    case 'language': return [
      { label: 'title', value: facts.title },
      { label: 'base', value: facts.base },
      { label: 'origin', value: facts.origin },
    ];
    case 'names': return [
      { label: 'title', value: facts.title },
      { label: 'names', value: String(facts.count) },
      { label: 'languages', value: orDash(facts.languages.join(', ')) },
    ];
    case 'hud': return [
      { label: 'title', value: facts.title },
      { label: 'made by', value: orDash(facts.author) },
      { label: 'parts', value: orDash(facts.parts.map((part) => ENGLISH_PACK_WORDS.hud.parts[part]).join(', ')) },
    ];
    case 'sprites': return [
      { label: 'title', value: facts.title },
      { label: 'made by', value: orDash(facts.author) },
      { label: 'sprites', value: String(facts.targets.length) },
    ];
    default: return [];
  }
};

const VersionDetails = (props: VersionDetailsProps) => {
  const { version } = props;
  const { review } = version;
  return (
    <SettingsSection title={`Version ${version.semver}`}>
      <StatRow label="state" value={<ReviewChip state={review.state} />} />
      <StatRow label="file" value={version.name} mono />
      <StatRow label="size" value={`${formatBytes(version.bytes)} (${version.bytes} bytes)`} mono />
      <StatRow label="sha-256" value={version.sha256 ?? '-'} mono />
      <StatRow label="container" value={version.container} mono />
      <StatRow label="content type" value={version.contentType || '-'} mono />
      <StatRow label="uploaded by" value={version.by.displayName} />
      <StatRow label="created" value={formatDate(version.createdAt, 'iso')} mono />
      <StatRow label="submitted" value={review.submittedAt ? formatDate(review.submittedAt, 'iso') : 'not yet'} mono />
      {review.decidedAt && <StatRow label="decided" value={formatDate(review.decidedAt, 'iso')} mono />}
      {version.removed && <StatRow label="file removed" value={`${formatDate(version.removed.at, 'iso')} · ${version.removed.reason}`} />}
      {version.facts
        ? factRows(version.facts).map((row) => <StatRow key={row.label} label={row.label} value={row.value} />)
        : <StatRow label="manifest" value="could not be read at upload" />}
    </SettingsSection>
  );
};

export { VersionDetails };
