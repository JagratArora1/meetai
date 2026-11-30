"use client";
import { ErrorState } from "@/components/error-state";

interface Props {
    error: Error & { digest?: string };
    reset: () => void;
}

const ErrorPage = ({ reset }: Props) => {
    return(
        <ErrorState
            title="Couldn't load your agents"
            description="Something went wrong while loading your agents. Please try again."
            onRetry={reset}
        />
    )
}
export default ErrorPage;
