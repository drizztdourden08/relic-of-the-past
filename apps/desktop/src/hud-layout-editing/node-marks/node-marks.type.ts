/* @layer renderer-components @kind types */
interface NodeMark {
  isOn: (id: string) => boolean;
  isInherited: (id: string) => boolean;
  toggle: (id: string) => void;
}

interface NodeMarks {
  hidden: NodeMark;
  pinned: NodeMark;
}

export type { NodeMark, NodeMarks };
