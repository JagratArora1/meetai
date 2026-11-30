import type { ReactNode } from "react";
import { InboxIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
    title: string;
    description: string;
    icon?: LucideIcon;
    /** Buttons or links shown under the text, such as the primary call to action. */
    action?: ReactNode;
    /** "dashed" for empty lists, "card" for a solid panel such as a meeting state. */
    variant?: "dashed" | "card";
    /** Spin the icon, for in-progress states. */
    iconSpin?: boolean;
    className?: string;
    children?: ReactNode;
    /** @deprecated Illustrations were replaced by icons; ignored. */
    image?: string;
}

export const EmptyState = ({
    title,
    description,
    icon: Icon = InboxIcon,
    action,
    variant = "dashed",
    iconSpin = false,
    className,
    children,
}: Props) => {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center rounded-xl px-6 py-14 text-center sm:py-16",
                variant === "dashed" && "border border-dashed bg-card/60",
                variant === "card" && "border bg-card shadow-xs",
                className,
            )}
        >
            <div className="relative mb-5">
                <div
                    aria-hidden
                    className="absolute inset-0 scale-150 rounded-full bg-primary/10 blur-2xl"
                />
                <div className="relative flex size-12 items-center justify-center rounded-xl border bg-background shadow-xs">
                    <Icon
                        aria-hidden
                        className={cn("size-5 text-primary", iconSpin && "animate-spin")}
                    />
                </div>
            </div>
            <h2 className="text-base font-semibold text-foreground">{title}</h2>
            <p className="mt-1.5 max-w-md text-sm text-muted-foreground">{description}</p>
            {children}
            {action ? (
                <div className="mt-6 flex flex-col-reverse items-stretch justify-center gap-2 sm:flex-row sm:items-center">
                    {action}
                </div>
            ) : null}
        </div>
    );
};
