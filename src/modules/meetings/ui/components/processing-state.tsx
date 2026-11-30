import { LoaderIcon } from "lucide-react";
import { EmptyState } from "@/components/empty-state";


export const ProcessingState = () => {
    return(
        <EmptyState
            variant="card"
            icon={LoaderIcon}
            iconSpin
            title="Preparing your summary"
            description="This meeting has ended. The summary will appear here in a few minutes."
        />
    )
}
