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

const Index = () => {
    const [activeTab, setActiveTab] = useState<Tab>("desks");
    const { workspace, selectDesk, selectChair, toggleAccessory, clearAll, totalWeekly, itemCount, allItems } =
        useWorkspace();

    const currentProducts = activeTab === "desks" ? desks : activeTab === "chairs" ? chairs : accessories;
    const onSelect = activeTab === "desks" ? selectDesk : activeTab === "chairs" ? selectChair : toggleAccessory;

    const isSelected = (id: string) => {
        if (activeTab === "desks") return workspace.desk?.id === id;
        if (activeTab === "chairs") return workspace.chair?.id === id;
        return workspace.accessories.some((a) => a.id === id);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/80 backdrop-blur-sm">
                <div className="container mx-auto flex items-center justify-between px-4 py-3">
                    <div>
                        <h1 className="text-xl font-bold text-foreground sm:text-2xl">
                            monis<span className="text-primary">.rent</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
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
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Design Your Dream Workspace
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                        Pick your desk, choose a chair, add your favorite accessories — watch your perfect Bali
                        workspace come to life. Rent it all, delivered and set up for you.
                    </p>
                </motion.div>

                <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
                    <motion.div
                        className="flex flex-col gap-4"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <CategoryTabs active={activeTab} onChange={setActiveTab} />

                        <motion.div
                            key={activeTab}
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
                                        isSelected={isSelected(product.id)}
                                        onSelect={onSelect}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right: Preview + Checkout */}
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

            {/* Footer */}
            <footer className="mt-12 border-t border-border bg-card py-6 text-center text-sm text-muted-foreground">
                <p>© 2026 monis.rent — Rent office equipment in Bali. No commitments, cancel anytime.</p>
            </footer>
        </div>
    );
};

export default Index;
