import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon, type LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface StatCardProps {
    label: string;
    value: number | undefined;
    hint: string;
    icon: LucideIcon;
    href: string;
    isLoading: boolean;
}

export const StatCard = ({ label, value, hint, icon: Icon, href, isLoading }: StatCardProps) => {
    return (
        <Link
            href={href}
            className="group flex flex-col rounded-xl border bg-card p-5 shadow-xs outline-none transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-sm focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden className="size-4" />
                </div>
            </div>
            <div className="mt-3 h-9">
                {isLoading ? (
                    <Skeleton className="h-8 w-14" />
                ) : (
                    <span className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                        {value ?? "–"}
                    </span>
                )}
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                {hint}
                <ArrowRightIcon
                    aria-hidden
                    className="size-3 opacity-0 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"
                />
            </p>
        </Link>
    );
};

interface SectionCardProps {
    title: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}

/** A titled card for the dashboard overview. */
export const SectionCard = ({ title, description, action, children, className }: SectionCardProps) => {
    return (
        <section className={cn("flex flex-col rounded-xl border bg-card shadow-xs", className)}>
            <div className="flex items-start justify-between gap-3 border-b px-5 py-4">
                <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-foreground">{title}</h2>
                    {description ? (
                        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
                    ) : null}
                </div>
                {action}
            </div>
            <div className="flex flex-1 flex-col p-2">{children}</div>
        </section>
    );
};

export const ListSkeleton = ({ rows = 3 }: { rows?: number }) => {
    return (
        <div role="status" aria-live="polite" className="flex flex-col">
            {Array.from({ length: rows }).map((_, index) => (
                <div key={index} className="flex items-center gap-3 px-3 py-2.5">
                    <Skeleton className="size-9 shrink-0 rounded-lg" />
                    <div className="flex flex-1 flex-col gap-1.5">
                        <Skeleton className="h-3.5 w-2/5" />
                        <Skeleton className="h-3 w-1/3" />
                    </div>
                    <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
                </div>
            ))}
            <span className="sr-only">Loading…</span>
        </div>
    );
};

interface InlineEmptyProps {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: ReactNode;
}

/** A compact empty state for a card on the overview. */
export const InlineEmpty = ({ icon: Icon, title, description, action }: InlineEmptyProps) => {
    return (
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
            <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Icon aria-hidden className="size-5" />
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">{title}</p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">{description}</p>
            {action ? <div className="mt-4">{action}</div> : null}
        </div>
    );
};

export const InlineError = ({ message }: { message: string }) => {
    return (
        <p role="alert" className="px-3 py-6 text-center text-sm text-muted-foreground">
            {message}
        </p>
    );
};
