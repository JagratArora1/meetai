import { LoaderIcon } from "lucide-react";
import { BrandMark } from "@/components/brand";

interface Props {
    label?: string;
}

/** Full-screen placeholder while the user, the Stream client or the call is being set up. */
export const CallLoading = ({ label = "Connecting to the call…" }: Props) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="call-backdrop flex min-h-svh flex-col items-center justify-center gap-5"
        >
            <BrandMark className="size-10" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <LoaderIcon aria-hidden className="size-4 animate-spin text-primary" />
                {label}
            </div>
        </div>
    );
};
