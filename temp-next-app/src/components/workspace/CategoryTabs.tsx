import { motion } from "framer-motion";
import { Armchair, MonitorSmartphone, Lamp } from "lucide-react";
import { cn } from "@/lib/utils";

export type CategoryName = "desks" | "chairs" | "accessories";

interface CategoryTabsProps {
  active: CategoryName;
  onChange: (tab: CategoryName) => void;
}

const CATEGORIES = [
  { id: "desks" as CategoryName, label: "Desks", icon: MonitorSmartphone },
  { id: "chairs" as CategoryName, label: "Chairs", icon: Armchair },
  { id: "accessories" as CategoryName, label: "Accessories", icon: Lamp },
];

export const CategoryTabs = ({ active, onChange }: CategoryTabsProps) => {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={cn(
              "relative flex w-full items-center justify-center gap-1 sm:gap-1.5 rounded-md px-2 py-2 sm:px-3 text-xs sm:text-sm font-medium transition-colors",
              isActive
                ? "text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBadge"
                className="absolute inset-0 rounded-md bg-green-600"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1 sm:gap-1.5">
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="truncate">{cat.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};
