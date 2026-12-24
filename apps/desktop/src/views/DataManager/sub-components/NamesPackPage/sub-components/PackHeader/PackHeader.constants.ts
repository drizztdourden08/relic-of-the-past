/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { MetaField } from '../../NamesPackPage.type';

const META_LABELS: Record<MetaField, Message> = {
  title: msg('language-names:page.title'),
  author: msg('language-names:page.author'),
  version: msg('language-names:page.version'),
  description: msg('language-names:page.description'),
};

const DESCRIPTION_ROWS = 2;

export { DESCRIPTION_ROWS, META_LABELS };
