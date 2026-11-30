import { Skeleton } from "@/components/ui/skeleton";

interface Props {
    rows?: number;
}

/** Placeholder with the shape of a list table, shown while the first page loads. */
export const DataTableSkeleton = ({ rows = 5 }: Props) => {
    return (
        <div role="status" aria-live="polite" className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="flex items-center gap-4 border-b bg-muted/50 px-4 py-3">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="ml-auto h-3 w-16" />
                    <Skeleton className="hidden h-3 w-16 sm:block" />
                </div>
                {Array.from({ length: rows }).map((_, index) => (
                    <div key={index} className="flex items-center gap-4 border-b px-4 py-4 last:border-b-0">
                        <Skeleton className="size-9 shrink-0 rounded-lg" />
                        <div className="flex flex-1 flex-col gap-2">
                            <Skeleton className="h-3.5 w-2/5 max-w-56" />
                            <Skeleton className="h-3 w-3/5 max-w-80" />
                        </div>
                        <Skeleton className="h-6 w-20 rounded-md" />
                        <Skeleton className="hidden h-6 w-20 rounded-md sm:block" />
                    </div>
                ))}
            </div>
            <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-32" />
                <div className="flex gap-2">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-20" />
                </div>
            </div>
            <span className="sr-only">Loading…</span>
        </div>
    );
};
