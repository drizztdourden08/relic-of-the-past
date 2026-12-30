/* @layer shared-types @kind types */
type TrackerHidesTo = 'revealed' | 'kinds' | 'places' | 'counts';

interface TrackerSettings {
  trackerHides: boolean;
  trackerHidesTo: TrackerHidesTo;
}

export type { TrackerHidesTo, TrackerSettings };
