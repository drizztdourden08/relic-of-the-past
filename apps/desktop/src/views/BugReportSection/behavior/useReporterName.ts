/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { REPORTER_PLATFORMS, reporterNameProblem } from '@rotp/hub-contracts';
import type { ReporterPlatform } from '@rotp/hub-contracts';
import type { ReporterNameModel, SetExtras } from '../BugReportSection.type';

const useReporterName = (addExtras: SetExtras): ReporterNameModel => {
  const [platform, keepPlatform] = useState<ReporterPlatform>(REPORTER_PLATFORMS[0].id);
  const [name, setName] = useState('');

  useEffect(() => { addExtras({ reporterName: { platform, name } }); }, [addExtras, platform, name]);

  const setPlatform = useCallback((next: string) => {
    keepPlatform((now) => REPORTER_PLATFORMS.find(({ id }) => id === next)?.id ?? now);
  }, []);

  return { platform, name, problem: reporterNameProblem({ platform, name }), setPlatform, setName };
};

export { useReporterName };
