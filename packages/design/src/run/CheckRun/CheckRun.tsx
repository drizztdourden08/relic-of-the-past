/* @layer site-kit @kind component */
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { useCheckRun } from './behavior/useCheckRun';
import type { CheckRunProps } from './CheckRun.type';
import { CheckRunResult } from './sub-components/CheckRunResult';
import './CheckRun.css';

const CheckRun = (props: CheckRunProps) => {
  const { words, onPick, renderBuilds, className } = props;
  const { file, result, typed, setTyped, pick } = useCheckRun(onPick);

  return (
    <Box className={className ? `check-run ${className}` : 'check-run'}>
      <Text as="p">{words.intro}</Text>
      <Box>
        <Button variant="primary" onClick={pick}>{words.open}</Button>
      </Box>
      {file !== null && result !== null && <CheckRunResult words={words} name={file.name} result={result} typed={typed} setTyped={setTyped} renderBuilds={renderBuilds} />}
      <Text as="p" variant="caption" tone="faint">{words.note}</Text>
    </Box>
  );
};

export { CheckRun };
