import Link from "next/link";
import { UsersIcon } from "lucide-react";
import { CallControls,SpeakerLayout,useCallStateHooks } from "@stream-io/video-react-sdk";
import { BrandMark } from "@/components/brand";

interface Props{
    onLeave:() => void;
    meetingName:string;
}

export const CallActive = ({onLeave,meetingName}:Props) => {
    const { useParticipantCount } = useCallStateHooks();
    const participantCount = useParticipantCount();
    return(
        <div className="flex h-svh flex-col gap-3 p-3 sm:gap-4 sm:p-4">
            <header className="flex shrink-0 items-center justify-between gap-3 rounded-2xl border bg-card/80 px-3 py-2.5 backdrop-blur sm:px-4">
                <div className="flex min-w-0 items-center gap-3">
                    <Link
                        href="/"
                        aria-label="MeetAI home"
                        className="flex size-9 shrink-0 items-center justify-center rounded-xl border bg-muted/60 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        <BrandMark className="size-5" />
                    </Link>
                    <div className="min-w-0">
                        <h1 className="truncate text-sm font-medium text-foreground">
                            {meetingName}
                        </h1>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                            <UsersIcon aria-hidden className="size-3" />
                            {participantCount} {participantCount === 1 ? "participant" : "participants"}
                        </p>
                    </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/15 px-2.5 py-1 text-xs font-medium text-destructive">
                    <span aria-hidden className="size-1.5 rounded-full bg-destructive motion-safe:animate-pulse" />
                    Live
                </span>
            </header>
            <div className="relative min-h-0 flex-1">
                <SpeakerLayout />
            </div>
            <div className="mx-auto flex w-full max-w-3xl shrink-0 justify-center rounded-2xl border bg-card/80 px-2 backdrop-blur sm:px-4">
                <CallControls onLeave={onLeave} />
            </div>
        </div>
    )
}
