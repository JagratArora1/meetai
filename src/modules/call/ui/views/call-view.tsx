"use client";
import Link from "next/link";
import { CircleCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CallProvider } from "../components/call-provider";

interface Props{
    meetingId:string;
};

export const CallView = ({
    meetingId
}:Props) => {
    const trpc = useTRPC();
    const {data} = useSuspenseQuery(trpc.meetings.getOne.queryOptions({id:meetingId}))
    if(data.status === "completed"){
        return(
            <div className="call-backdrop flex min-h-svh items-center justify-center px-4 py-10">
                <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-lg">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <CircleCheckIcon aria-hidden className="size-6" />
                    </div>
                    <h1 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                        Meeting has ended
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        You can no longer join this meeting. Its summary, transcript and recording are on the meeting page.
                    </p>
                    <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
                        <Button asChild variant="outline">
                            <Link href="/meetings">Back to meetings</Link>
                        </Button>
                        <Button asChild>
                            <Link href={`/meetings/${meetingId}`}>View meeting</Link>
                        </Button>
                    </div>
                </div>
            </div>
        )
    }
    return(
        <div>
            <CallProvider meetingId={meetingId} meetingName={data.name} />
        </div>
    )
}
