import Link from "next/link";
import { CircleCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    meetingId?: string;
}

export const CallEnded = ({ meetingId }: Props) => {
    return(
        <div className="call-backdrop flex min-h-svh items-center justify-center px-4 py-10">
            <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-lg motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <CircleCheckIcon aria-hidden className="size-6" />
                </div>
                <h1 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                    You have ended the call
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    The summary will appear in a few minutes, along with the transcript and the recording.
                </p>
                <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
                    <Button asChild variant="outline">
                        <Link href="/meetings">
                            Back to meetings
                        </Link>
                    </Button>
                    {meetingId ? (
                        <Button asChild>
                            <Link href={`/meetings/${meetingId}`}>
                                View meeting
                            </Link>
                        </Button>
                    ) : null}
                </div>
            </div>
        </div>
    )
}
