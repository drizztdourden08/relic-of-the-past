/* @layer shared-sanctuary @kind types */
import type { REPORTER_PLATFORMS } from './reporter-name.constants';

type ReporterPlatform = (typeof REPORTER_PLATFORMS)[number]['id'];

type ReporterName = { platform: ReporterPlatform; name: string };

type ReporterNameProblem = 'too-long' | 'hidden-characters' | 'email';

export type { ReporterName, ReporterNameProblem, ReporterPlatform };
