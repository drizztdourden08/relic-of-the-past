/* @layer site-kit @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { verdictOf } from '../behavior/verdict-of';
import type { CheckRunResultProps } from '../CheckRun.type';
import { CheckRunCompare } from './CheckRunCompare';
import { CheckRunFacts } from './CheckRunFacts';

const CheckRunResult = ({ words, name, result, typed, setTyped, renderBuilds }: CheckRunResultProps) => {
  const { check, facts } = result;
  const { code, brokenAt } = check;
  const verdict = verdictOf(check, words);

  return (
    <Box className="check-run__result" data-verdict={verdict.kind}>
      <Text as="p" variant="caption" tone="faint">{words.file(name)}</Text>
      <Text as="p" role="status" className="check-run__verdict">{verdict.text}</Text>
      {verdict.problems.map((problem) => <Text as="p" key={problem}>{problem}</Text>)}
      {brokenAt !== null && <Text as="p">{words.brokenAt(brokenAt + 1)}</Text>}
      {code !== null && (
        <Box className="check-run__code">
          <Text as="span" variant="caption" tone="faint">{words.code}</Text>
          <Text as="span" className="check-run__code-text" mono>{code}</Text>
        </Box>
      )}
      {facts !== null && <CheckRunFacts words={words} facts={facts} renderBuilds={renderBuilds} />}
      {code !== null && <CheckRunCompare words={words} code={code} typed={typed} setTyped={setTyped} />}
    </Box>
  );
};

export { CheckRunResult };
