import { motion, AnimatePresence, type Variants, type Transition } from "framer-motion";
import { WorkspaceState } from "@/types/workspace";
import { Eye, Sparkles } from "lucide-react";
import heroWorkspace from "@/assets/hero-workspace.jpg";
import Image from "next/image";

interface WorkspacePreviewProps {
    workspace: WorkspaceState;
}

const floatTransition: Transition = {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
};

const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.3, y: 40, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { type: "spring" as const, stiffness: 200, damping: 20 },
    },
    exit: {
        opacity: 0,
        scale: 0.3,
        y: 30,
        filter: "blur(8px)",
        transition: { duration: 0.25 },
    },
};

export function WorkspacePreview({ workspace }: WorkspacePreviewProps) {
    const hasItems =
        workspace.desk || workspace.chair || workspace.accessories.length > 0;
    const isComplete =
        workspace.desk && workspace.chair && workspace.accessories.length > 0;

    return (
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
            {/* Label */}
            <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5">
                <Eye className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">
                    Workspace Preview
                </span>
                {isComplete && (
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="ml-auto flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                        <Sparkles className="h-3 w-3" />
                        Setup Complete!
                    </motion.span>
                )}
            </div>

            {/* Scene */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                    src={heroWorkspace}
                    alt="Bali workspace background"
                    className="h-full w-full object-cover transition-all duration-700"
                    style={{ opacity: hasItems ? 0.15 : 0.3 }}
                    width={1920}
                    height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                {/* Empty state */}
                <AnimatePresence>
                    {!hasItems && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                        >
                            <motion.div
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="text-4xl"
                            >
                                🪑
                            </motion.div>
                            <p className="text-lg font-semibold text-foreground">
                                Your workspace is empty
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Pick a desk, chair, and accessories to see your setup
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Unified workspace scene */}
                {hasItems && (
                    <div className="absolute inset-0 flex items-end justify-center px-4 pb-6 pt-4">
                        <div className="relative flex w-full max-w-lg items-end justify-center">
                            {/* Desk */}
                            <AnimatePresence mode="popLayout">
                                {workspace.desk && (
                                    <motion.div
                                        key={workspace.desk.id}
                                        variants={itemVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="relative z-10 flex flex-col items-center"
                                    >
                                        <motion.div animate={{ y: [0, -6, 0] }} transition={floatTransition}>
                                            <div className="h-32 w-48 overflow-hidden rounded-xl border-2 border-primary/40 bg-background shadow-2xl shadow-primary/10 sm:h-40 sm:w-60">
                                                <Image
                                                    src={workspace.desk.image}
                                                    alt={workspace.desk.name}
                                                    width={240}
                                                    height={160}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </motion.div>
                                        <motion.span
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="mt-1.5 whitespace-nowrap rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold text-primary-foreground shadow-lg"
                                        >
                                            {workspace.desk.name}
                                        </motion.span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Chair */}
                            <AnimatePresence mode="popLayout">
                                {workspace.chair && (
                                    <motion.div
                                        key={workspace.chair.id}
                                        variants={itemVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="relative z-20 -ml-6 flex flex-col items-center"
                                    >
                                        <motion.div
                                            animate={{ y: [0, -4, 0] }}
                                            transition={{ ...floatTransition, delay: 0.5 }}
                                        >
                                            <div className="h-24 w-24 overflow-hidden rounded-xl border-2 border-primary/40 bg-background shadow-2xl shadow-primary/10 sm:h-32 sm:w-32">
                                                <Image
                                                    src={workspace.chair.image}
                                                    alt={workspace.chair.name}
                                                    width={128}
                                                    height={128}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </motion.div>
                                        <motion.span
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="mt-1.5 whitespace-nowrap rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold text-primary-foreground shadow-lg"
                                        >
                                            {workspace.chair.name}
                                        </motion.span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Accessories */}
                            <div className="absolute -right-2 -top-2 z-30 flex flex-wrap items-end gap-2 sm:right-0 sm:top-0">
                                <AnimatePresence mode="popLayout">
                                    {workspace.accessories.map((acc, i) => (
                                        <motion.div
                                            key={acc.id}
                                            variants={itemVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="flex flex-col items-center"
                                        >
                                            <motion.div
                                                animate={{ y: [0, -3, 0] }}
                                                transition={{
                                                    duration: 2.5 + i * 0.3,
                                                    repeat: Infinity,
                                                    ease: "easeInOut" as const,
                                                    delay: i * 0.2,
                                                }}
                                            >
                                                <div className="h-14 w-14 overflow-hidden rounded-lg border-2 border-accent bg-background shadow-lg sm:h-18 sm:w-18">
                                                    <Image
                                                        src={acc.image}
                                                        alt={acc.name}
                                                        width={80}
                                                        height={80}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                            </motion.div>
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.3 + i * 0.08 }}
                                                className="mt-1 max-w-[60px] truncate whitespace-nowrap rounded-full bg-accent px-2 py-0.5 text-[9px] font-medium text-accent-foreground"
                                            >
                                                {acc.name}
                                            </motion.span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                )}

                {/* Glow effect when complete */}
                <AnimatePresence>
                    {isComplete && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="pointer-events-none absolute inset-0 rounded-2xl"
                            style={{
                                background:
                                    "radial-gradient(ellipse at center bottom, hsl(152 55% 36% / 0.12), transparent 70%)",
                            }}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
