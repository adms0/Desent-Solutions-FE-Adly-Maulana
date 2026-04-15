import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Product } from "@/types/workspace";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface ProductCardProps {
    product: Product;
    isSelected: boolean;
    onSelect: (product: Product) => void;
}

export function ProductCard({ product, isSelected, onSelect }: ProductCardProps) {
    return (
        <motion.button
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => onSelect(product)}
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-xl border-2 bg-card text-left transition-all duration-300",
                isSelected
                    ? "border-primary shadow-lg shadow-primary/25 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
            )}
        >
            <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    width={512}
                    height={512}
                    className={cn(
                        "h-full w-full object-cover transition-all duration-500",
                        isSelected ? "scale-105" : "group-hover:scale-110"
                    )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <motion.div
                    initial={false}
                    animate={
                        isSelected
                            ? { scale: 1, rotate: 0, backgroundColor: "hsl(152 55% 36%)" }
                            : { scale: 1, rotate: 0 }
                    }
                    whileTap={{ scale: 0.8, rotate: -10 }}
                    className={cn(
                        "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full transition-all",
                        isSelected
                            ? "bg-primary text-primary-foreground shadow-lg"
                            : "bg-background/80 text-muted-foreground backdrop-blur-sm"
                    )}
                >
                    <AnimatedIcon isSelected={isSelected} />
                </motion.div>
            </div>
            <div className="flex flex-1 flex-col gap-1 p-3">
                <h3 className="text-sm font-semibold text-foreground">{product.name}</h3>
                <p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>
                <p className="mt-auto pt-2 text-sm font-bold text-primary">
                    ${product.price}<span className="text-xs font-normal text-muted-foreground">/week</span>
                </p>
            </div>
        </motion.button>
    );
}

function AnimatedIcon({ isSelected }: { isSelected: boolean }) {
    return (
        <motion.div
            initial={false}
            animate={{ rotate: isSelected ? 0 : 0, scale: isSelected ? [1.3, 1] : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
            {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </motion.div>
    );
}
