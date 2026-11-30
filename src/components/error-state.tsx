import { RotateCcwIcon, TriangleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
    title: string;
    description: string;
    /** Shows a "Try again" button that calls this. */
    onRetry?: () => void;
    className?: string;
}

export const ErrorState = ({ title, description, onRetry, className }: Props) => {
    return (
        <div className={cn("flex flex-1 items-center justify-center py-10", className)}>
            <div
                role="alert"
                className="flex w-full max-w-md flex-col items-center rounded-xl border bg-card px-6 py-10 text-center shadow-xs"
            >
                <div className="flex size-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                    <TriangleAlertIcon aria-hidden className="size-5" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-foreground">{title}</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
                {onRetry ? (
                    <Button variant="outline" size="sm" className="mt-6" onClick={onRetry}>
                        <RotateCcwIcon />
                        Try again
                    </Button>
                ) : null}
            </div>
        </div>
    );
};
