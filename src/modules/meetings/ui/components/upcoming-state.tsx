import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CalendarClockIcon, VideoIcon } from "lucide-react";

interface Props{
    meetingId:string;
}

export const UpcomingState = ({
    meetingId,
}:Props) => {
    return(
        <EmptyState
            variant="card"
            icon={CalendarClockIcon}
            title="Not started yet"
            description="Start the meeting to talk with your agent. Once it ends, the summary, transcript and recording appear here."
            action={
                <Button asChild size="lg">
                    <Link href={`/call/${meetingId}`}>
                        <VideoIcon />
                        Start meeting
                    </Link>
                </Button>
            }
        />
    )
}
