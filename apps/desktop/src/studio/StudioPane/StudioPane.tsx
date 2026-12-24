/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { StudioActionRow } from './sub-components/StudioActionRow';
import type { StudioPaneProps } from './StudioPane.type';
import './StudioPane.css';

const StudioPane = (props: StudioPaneProps) => {
  const { label, actions, status, banner, className, children } = props;
  const t = useT();

  return (
    <Box as="section" aria-label={label} className={className ? `studio-pane ${className}` : 'studio-pane'}>
      {banner}
      <StudioActionRow label={t('compounds:studio-pane.actions', { label })} actions={actions} status={status} />
      {children}
    </Box>
  );
};

export { StudioPane };
