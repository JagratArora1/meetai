import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    className?: string;
}

/** The title row at the top of a dashboard page: heading, one line of context, actions. */
export const PageHeader = ({ title, description, actions, className }: Props) => {
    return (
        <div
            className={cn(
                "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
                className,
            )}
        >
            <div className="min-w-0 space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
                {description ? (
                    <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
                ) : null}
            </div>
            {actions ? (
                <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
            ) : null}
        </div>
    );
};
