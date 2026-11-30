import { CircleXIcon } from "lucide-react";
import { EmptyState } from "@/components/empty-state";


export const CancelledState = () => {
    return(
        <EmptyState
            variant="card"
            icon={CircleXIcon}
            title="Meeting cancelled"
            description="This meeting was cancelled."
        />
    )
}
