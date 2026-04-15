import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, X, ArrowRight, PartyPopper } from "lucide-react";
import { Product, WorkspaceState } from "@/types/workspace";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";

interface CheckoutPanelProps {
    workspace: WorkspaceState;
    allItems: Product[];
    totalWeekly: number;
    itemCount: number;
    onClear: () => void;
}

export function CheckoutPanel({
    workspace,
    allItems,
    totalWeekly,
    itemCount,
    onClear,
}: CheckoutPanelProps) {
    const [showCheckout, setShowCheckout] = useState(false);
    const [rentalWeeks, setRentalWeeks] = useState(4);
    const [submitted, setSubmitted] = useState(false);

    const handleRent = () => {
        setSubmitted(true);
        toast({
            title: "🎉 Workspace Rented!",
            description: `Your dream workspace will be delivered and set up in Bali. Total: $${totalWeekly * rentalWeeks} for ${rentalWeeks} weeks.`,
        });
    };

    if (submitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center"
            >
                <PartyPopper className="h-12 w-12 text-primary" />
                <h2 className="text-xl font-bold text-foreground">You're All Set!</h2>
                <p className="text-sm text-muted-foreground">
                    Your workspace will be delivered and set up at your location in Bali within 24 hours. Our
                    team will contact you to confirm the delivery details.
                </p>
                <p className="text-2xl font-bold text-primary">
                    ${totalWeekly * rentalWeeks}
                    <span className="text-sm font-normal text-muted-foreground">
                        {" "}
                        for {rentalWeeks} weeks
                    </span>
                </p>
                <Button
                    variant="outline"
                    onClick={() => {
                        setSubmitted(false);
                        onClear();
                        setShowCheckout(false);
                    }}
                >
                    Build Another Workspace
                </Button>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {/* Summary bar */}
            <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <ShoppingCart className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-foreground">
                            {itemCount} {itemCount === 1 ? "item" : "items"} selected
                        </p>
                        <p className="text-lg font-bold text-primary">
                            ${totalWeekly}
                            <span className="text-xs font-normal text-muted-foreground">/week</span>
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    {itemCount > 0 && (
                        <Button variant="ghost" size="sm" onClick={onClear}>
                            <Trash2 className="mr-1 h-4 w-4" /> Clear
                        </Button>
                    )}
                    <Button
                        size="sm"
                        disabled={itemCount === 0}
                        onClick={() => setShowCheckout(!showCheckout)}
                    >
                        {showCheckout ? "Hide" : "Review & Rent"}
                        <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Checkout detail */}
            <AnimatePresence>
                {showCheckout && itemCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="rounded-xl border border-border bg-card p-4">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-foreground">Your Setup</h3>
                                <button
                                    onClick={() => setShowCheckout(false)}
                                    className="rounded-full p-1 text-muted-foreground hover:bg-muted"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                {allItems.map((item) => (
                                    <div key={item.id} className="flex items-center gap-3">
                                        <div className="h-12 w-12 overflow-hidden rounded-lg bg-muted">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                width={48}
                                                height={48}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-foreground">{item.name}</p>
                                            <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-foreground">${item.price}/wk</p>
                                    </div>
                                ))}
                            </div>

                            <div className="my-4 border-t border-border" />

                            {/* Rental duration */}
                            <div className="mb-4">
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Rental Duration
                                </label>
                                <div className="flex gap-2">
                                    {[1, 2, 4, 8, 12].map((weeks) => (
                                        <button
                                            key={weeks}
                                            onClick={() => setRentalWeeks(weeks)}
                                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${rentalWeeks === weeks
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-muted text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            {weeks}w
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-end justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Total for {rentalWeeks} {rentalWeeks === 1 ? "week" : "weeks"}
                                    </p>
                                    <p className="text-2xl font-bold text-primary">
                                        ${totalWeekly * rentalWeeks}
                                    </p>
                                </div>
                                <Button size="lg" onClick={handleRent} className="gap-2">
                                    <ShoppingCart className="h-4 w-4" />
                                    Rent My Setup
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
