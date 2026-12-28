/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { CellIssue } from '../pack-cells.type';

const markOf = ({ id, typed }: CellIssue): string => `${id}:${typed}`;

const useIssueInView = (issues: CellIssue[]) => {
  const listRef = useRef<HTMLElement>(null);
  const seen = useRef<ReadonlySet<string>>(new Set());

  useEffect(() => {
    const fresh = issues.findIndex((issue) => issue.waiting && !seen.current.has(markOf(issue)));
    seen.current = new Set(issues.map(markOf));
    listRef.current?.children.item(fresh)?.scrollIntoView({ block: 'nearest' });
  }, [issues]);

  return { listRef };
};

export { useIssueInView };
