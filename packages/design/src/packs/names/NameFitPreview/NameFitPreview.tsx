/* @layer renderer-components @kind component */
import { Box, Button, EmptyState, Flex, SectionHeader, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { PreviewView } from '../../language/compounds/preview';
import type { NameFitPreviewProps } from './NameFitPreview.type';
import './NameFitPreview.css';

const NameFitPreview = (props: NameFitPreviewProps) => {
  const {
    line, position, terms, metrics, sheet, menuLines, menuStatus, menuTone, words, onPrevious, onNext,
  } = props;
  return (
    <Stack className="name-fit-preview" gap="sm">
      <SectionHeader title={words.title} subtitle={line?.title} />
      {line === null ? <EmptyState message={words.noLines} size="sm" /> : (
        <>
          <PreviewView blocks={line.blocks} terms={terms} metrics={metrics} sheet={sheet} words={words.screen} />
          <Flex gap="sm" align="center" wrap>
            <Status tone={line.tone}>{line.status}</Status>
            <Text as="span" variant="caption" tone="muted">{position}</Text>
            <Button variant="quiet" size="sm" onClick={onPrevious}>{words.previous}</Button>
            <Button variant="quiet" size="sm" onClick={onNext}>{words.next}</Button>
          </Flex>
        </>
      )}
      {menuLines === null ? null : (
        <Flex gap="sm" align="center" wrap>
          <Text as="span" variant="caption" tone="muted">{words.menu}</Text>
          <Box className="name-fit-preview__menu">
            {menuLines.map((text, at) => <Text as="span" mono key={`${at}:${text}`}>{text}</Text>)}
          </Box>
          {menuStatus === null ? null : <Status tone={menuTone}>{menuStatus}</Status>}
        </Flex>
      )}
    </Stack>
  );
};

export { NameFitPreview };
