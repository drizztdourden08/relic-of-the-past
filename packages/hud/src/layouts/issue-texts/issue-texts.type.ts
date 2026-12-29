/* @layer shared-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';

interface HudIssue {
  readonly path: string;
  readonly message: Message;
}

type Issues = HudIssue[];

type IssueObject = 'layout' | 'element' | 'node' | 'keyframe' | 'animation' | 'transition' | 'style';

type IssueText =
  | 'id' | 'text' | 'expression' | 'filled-expression' | 'colour' | 'file' | 'language' | 'text-key'
  | 'credit' | 'based-on' | 'glyph-pack';

type IssueName = 'text' | 'node' | 'page' | 'panel' | 'app-page' | 'picture' | 'menu-choice';

type IssueItems = 'slots' | 'extents' | 'shadows' | 'animations' | 'ids';

type IssueOwner =
  | 'layout' | 'node' | 'part-use' | 'part' | 'text' | 'button' | 'face' | 'glyph-face' | 'shape' | 'outline'
  | 'step' | 'flex' | 'sprite' | 'repeat' | 'case' | 'keyframe' | 'animation' | 'transition';

type IssueInput = 'value' | 'expression' | 'text' | 'picture' | 'color' | 'element' | 'setting';

type IssueBox = 'screen' | 'streamer' | 'menu' | 'page' | 'panel' | 'quick';

type IssueMenuThing = 'presses' | 'lists' | 'cursor';

type IssueItem = 'list' | 'page' | 'column' | 'case';

export type {
  HudIssue, IssueBox, IssueInput, IssueItem, IssueItems, IssueMenuThing, IssueName, IssueObject, IssueOwner, Issues,
  IssueText,
};
