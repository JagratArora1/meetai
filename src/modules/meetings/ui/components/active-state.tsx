import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { RadioIcon, VideoIcon } from "lucide-react";

interface Props{
    meetingId:string;
}

export const ActiveState = ({
    meetingId,
}:Props) => {
    return(
        <EmptyState
            variant="card"
            icon={RadioIcon}
            title="Meeting is active"
            description="The meeting ends when all participants have left."
            action={
                <Button asChild size="lg">
                    <Link href={`/call/${meetingId}`}>
                        <VideoIcon />
                        Join meeting
                    </Link>
                </Button>
            }
        />
    )
}
