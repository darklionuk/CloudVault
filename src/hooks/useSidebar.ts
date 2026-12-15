import { useCallback, useState } from "react";

export interface UseSidebarResult {
  collapsed: boolean;
  toggle: () => void;
  setCollapsed: (v: boolean) => void;
}

/** Sidebar collapse state (persisted per session, not across restarts). */
export function useSidebar(initial = false): UseSidebarResult {
  const [collapsed, setCollapsed] = useState(initial);
  const toggle = useCallback(() => setCollapsed((c) => !c), []);
  return { collapsed, toggle, setCollapsed };
}
