import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    /** With `total` and `pageSize`, shows "Showing 1–10 of 24" instead of only the page. */
    total?: number;
    pageSize?: number;
}

export const DataPagination = ({
    page,
    totalPages,
    onPageChange,
    total,
    pageSize,
}: Props) => {
    const hasRange = total !== undefined && pageSize !== undefined && total > 0;
    const from = hasRange ? Math.min((page - 1) * pageSize + 1, total) : 0;
    const to = hasRange ? Math.min(page * pageSize, total) : 0;
    return (
        <nav
            aria-label="Pagination"
            className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row"
        >
            <p className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
                {hasRange ? (
                    <>
                        Showing <span className="font-medium text-foreground">{from}–{to}</span> of{" "}
                        <span className="font-medium text-foreground">{total}</span>
                    </>
                ) : (
                    <>Page {page} of {totalPages || 1}</>
                )}
            </p>
            <div className="flex items-center gap-2">
                {hasRange ? (
                    <span className="mr-1 hidden text-sm text-muted-foreground tabular-nums sm:inline">
                        Page {page} of {totalPages || 1}
                    </span>
                ) : null}
                <Button
                    disabled={page === 1}
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(Math.max(1, page - 1))}
                >
                    <ChevronLeftIcon />
                    Previous
                </Button>
                <Button
                    disabled={page === totalPages || totalPages === 0}
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(Math.min(totalPages, page + 1))}
                >
                    Next
                    <ChevronRightIcon />
                </Button>
            </div>
        </nav>
    );
};
