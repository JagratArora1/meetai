import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
    title: string;
    description: string;
    className?: string;
}

export const LoadingState = ({ title, description, className }: Props) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className={cn("flex flex-1 items-center justify-center py-12", className)}
        >
            <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex size-11 items-center justify-center rounded-xl border bg-card shadow-xs">
                    <Loader2Icon aria-hidden className="size-5 animate-spin text-primary" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                </div>
            </div>
        </div>
    );
};
