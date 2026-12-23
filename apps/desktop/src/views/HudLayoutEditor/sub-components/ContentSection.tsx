/* @layer renderer-components @kind component */
import { ReadOnlyContent } from './ReadOnlyContent';
import { ELEMENT_CONTENT } from './ContentSection.constants';
import type { ContentSectionProps, ElementContent, ElementContentProps } from './ContentSection.type';

const ContentSection = (props: ContentSectionProps) => {
  const { node, onPatch, ...surroundings } = props;
  const { element } = node;
  const setElement: ElementContentProps['onChange'] = (patch) => onPatch({ element: { ...element, ...patch } });
  const Content = (ELEMENT_CONTENT[element.type] as ElementContent | undefined) ?? ReadOnlyContent;

  return <Content spec={element} onChange={setElement} {...surroundings} />;
};

export { ContentSection };
