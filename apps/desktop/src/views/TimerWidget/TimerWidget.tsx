/* @layer renderer-widgets @kind component */
import { WidgetBody } from './sub-components/WidgetBody';
import { WidgetSplitEditor } from './sub-components/WidgetSplitEditor';
import './TimerWidget.css';

const TimerWidgetContent = () => (
  <>
    <WidgetBody />
    <WidgetSplitEditor />
  </>
);

export { TimerWidgetContent };
