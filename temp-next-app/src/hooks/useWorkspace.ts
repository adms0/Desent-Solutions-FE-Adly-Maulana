import { useState, useCallback, useMemo } from "react";
import { Product, WorkspaceState } from "@/types/workspace";

export function useWorkspace() {
  const [workspace, setWorkspace] = useState<WorkspaceState>({
    desk: null,
    chair: null,
    accessories: [],
  });

  const selectDesk = useCallback((desk: Product) => {
    setWorkspace((prev) => ({
      ...prev,
      desk: prev.desk?.id === desk.id ? null : desk,
    }));
  }, []);

  const selectChair = useCallback((chair: Product) => {
    setWorkspace((prev) => ({
      ...prev,
      chair: prev.chair?.id === chair.id ? null : chair,
    }));
  }, []);

  const toggleAccessory = useCallback((accessory: Product) => {
    setWorkspace((prev) => {
      const exists = prev.accessories.find((a) => a.id === accessory.id);
      return {
        ...prev,
        accessories: exists
          ? prev.accessories.filter((a) => a.id !== accessory.id)
          : [...prev.accessories, accessory],
      };
    });
  }, []);

  const clearAll = useCallback(() => {
    setWorkspace({ desk: null, chair: null, accessories: [] });
  }, []);

  const totalWeekly = useMemo(() => {
    let total = 0;
    if (workspace.desk) total += workspace.desk.price;
    if (workspace.chair) total += workspace.chair.price;
    workspace.accessories.forEach((a) => (total += a.price));
    return total;
  }, [workspace]);

  const itemCount = useMemo(() => {
    let count = 0;
    if (workspace.desk) count++;
    if (workspace.chair) count++;
    count += workspace.accessories.length;
    return count;
  }, [workspace]);

  const allItems = useMemo(() => {
    const items: Product[] = [];
    if (workspace.desk) items.push(workspace.desk);
    if (workspace.chair) items.push(workspace.chair);
    items.push(...workspace.accessories);
    return items;
  }, [workspace]);

  return {
    workspace,
    selectDesk,
    selectChair,
    toggleAccessory,
    clearAll,
    totalWeekly,
    itemCount,
    allItems,
  };
}
