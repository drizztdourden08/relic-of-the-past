/* @layer renderer-components @kind component */
import { useBuildsText } from '@app/build-code';
import type { BuildsLineProps } from '../CheckRunDialog.type';

const BuildsLine = ({ builds }: BuildsLineProps) => useBuildsText(builds);

export { BuildsLine };
