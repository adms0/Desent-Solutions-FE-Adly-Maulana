import { motion } from "framer-motion";
import { Armchair, MonitorSmartphone, Lamp } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "desks" | "chairs" | "accessories";

interface CategoryTabsProps {
    active: Tab;
    onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "desks", label: "Desks", icon: MonitorSmartphone },
    { id: "chairs", label: "Chairs", icon: Armchair },
    { id: "accessories", label: "Accessories", icon: Lamp },
];

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
    return (
        <div className="flex gap-1 rounded-lg bg-muted p-1">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = active === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => onChange(tab.id)}
                        className={cn(
                            "relative flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 rounded-md bg-primary"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            <Icon className="h-4 w-4" />
                            <span className="hidden sm:inline">{tab.label}</span>
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
