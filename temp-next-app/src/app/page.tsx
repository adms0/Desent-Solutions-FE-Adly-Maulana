"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { desks, chairs, accessories } from "@/data/products";
import { useWorkspace } from "@/hooks/useWorkspace";
import { ProductCard } from "@/components/workspace/ProductCard";
import { CategoryTabs } from "@/components/workspace/CategoryTabs";
import { WorkspacePreview } from "@/components/workspace/WorkspacePreview";
import { CheckoutPanel } from "@/components/workspace/CheckoutPanel";

type Tab = "desks" | "chairs" | "accessories";

const HomePage = () => {
  const [viewCategory, setViewCategory] = useState<Tab>("desks");
  const {
    workspace,
    selectDesk,
    selectChair,
    toggleAccessory,
    clearAll,
    totalWeekly,
    itemCount,
    allItems,
  } = useWorkspace();

  const productsMap = { desks, chairs, accessories };
  const currentProducts = productsMap[viewCategory];

  const selectionMap = { desks: selectDesk, chairs: selectChair, accessories: toggleAccessory };
  const onSelect = selectionMap[viewCategory];

  const checkIsSelected = (id: string) => {
    if (viewCategory === "desks") return workspace.desk?.id === id;
    if (viewCategory === "chairs") return workspace.chair?.id === id;
    return workspace.accessories.some((a) => a.id === id);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <h1 className="text-lg font-bold text-foreground sm:text-xl md:text-2xl shrink-0">
            monis<span className="text-primary">.rent</span>
          </h1>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground shrink-0">
            <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span>Bali, Indonesia</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Design Your Dream Workspace
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-muted-foreground px-2 sm:px-0">
            Pick your desk, choose a chair, add your favorite accessories —
            watch your perfect Bali workspace come to life. Rent it all,
            delivered and set up for you.
          </p>
        </motion.div>

        <div className="flex flex-col-reverse gap-6 lg:grid lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CategoryTabs active={viewCategory} onChange={setViewCategory} />

            <motion.div
              key={viewCategory}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
            >
              {currentProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <ProductCard
                    product={product}
                    isSelected={checkIsSelected(product.id)}
                    onSelect={onSelect}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <WorkspacePreview workspace={workspace} />
            <CheckoutPanel
              workspace={workspace}
              allItems={allItems}
              totalWeekly={totalWeekly}
              itemCount={itemCount}
              onClear={clearAll}
            />
          </motion.div>
        </div>
      </main>
      <footer className="mt-12 border-t border-border bg-card py-6 text-center text-sm text-muted-foreground">
        <p>
          © 2026 monis.rent — Rent office equipment in Bali. No commitments,
          cancel anytime.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
