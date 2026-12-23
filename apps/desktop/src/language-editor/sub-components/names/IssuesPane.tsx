/* @layer renderer-components @kind component */
import { Box, Callout, Text } from '@drizztdourden08/tessera/primitives';
import { FitReport } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { useReviewWords } from '../../behavior/names';
import type { IssuesPaneProps } from './names-pane.type';

const IssuesPane = (props: IssuesPaneProps) => {
  const { check, report, onOpen } = props;
  const t = useT();
  const words = useReviewWords();
  const ready = check.blocking === 0;

  return (
    <Box className="names-pane__main">
      <Callout tone={ready ? 'success' : 'warning'}>
        {ready ? t('language-editor:bake.ready') : t('language-editor:bake.problems', { count: check.blocking })}
        {check.pending ? ` ${t('language-editor:bake.checking')}` : ''}
      </Callout>
      <FitReport rows={report.rows} words={words.report} onOpen={onOpen} />
      {report.hidden > 0 ? (
        <Text as="p" variant="caption" tone="muted">{t('language-editor:issues.capped', { count: report.hidden })}</Text>
      ) : null}
    </Box>
  );
};

export { IssuesPane };
