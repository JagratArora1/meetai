"use client";

import { ErrorState } from "@/components/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { MeetingIdViewHeader } from "../components/meeting-id-view-header";
import { useRouter } from "next/navigation";
import { useConfirm } from "@/hooks/use-confirm";
import { UpdateMeetingDialog } from "../components/update-meeting-dialog";
import { useState } from "react";
import { UpcomingState } from "../components/upcoming-state";
import { ActiveState } from "../components/active-state";
import { CancelledState } from "../components/cancelled-state";
import { ProcessingState } from "../components/processing-state";
import { CompletedState } from "../components/completed-state";

interface Props{
    meetingId:string
}

export const MeetingIdView = ({meetingId}:Props) => {
    const trpc =useTRPC();
    const router = useRouter();
    const queryClient = useQueryClient();
    const [updateMeetingDialogOpen,setUpdateMeetingDialogOpen] = useState(false);
    const [RemoveConfirmation,confirmRemove] = useConfirm(
        "Delete this meeting?",
        "The meeting and its summary are removed. This can't be undone.",
        { confirmLabel: "Delete meeting", destructive: true },
    )
    const {data} = useSuspenseQuery(
        trpc.meetings.getOne.queryOptions({id:meetingId})
    )
    const removeMeeting = useMutation(
        trpc.meetings.remove.mutationOptions({
            onSuccess:async () => {
                await queryClient.invalidateQueries(trpc.meetings.getMany.queryOptions({}));
                await queryClient.invalidateQueries(
                    trpc.premium.getFreeUsage.queryOptions(),
                );
                router.push("/meetings")
            }
        })
    )
    const handleRemoveMeeting = async () => {
        const ok = await confirmRemove();
        if(!ok) return;
        await removeMeeting.mutateAsync({id:meetingId})
    }
    const isActive = data.status === "active";
    const isUpcoming = data.status === "upcoming";
    const isCancelled = data.status === "cancelled";
    const isProcessing = data.status === "processing";
    const isCompleted = data.status === "completed";
    return(
        <>
            <RemoveConfirmation />
            <UpdateMeetingDialog
                open={updateMeetingDialogOpen}
                onOpenChange={setUpdateMeetingDialogOpen}
                initialValues={data}
            />
            <MeetingIdViewHeader
                meeting={data}
                onEdit={() => setUpdateMeetingDialogOpen(true)}
                onRemove={handleRemoveMeeting}
            />
            {isCancelled && <CancelledState />}
            {isProcessing && <ProcessingState />}
            {isCompleted && <CompletedState data={data}/>}
            {isActive && <ActiveState meetingId={meetingId} />}
            {isUpcoming && (<UpcomingState meetingId={meetingId}/>)}
        </>
    )
}

export const MeetingIdViewLoading = () => {
    return (
        <div role="status" aria-live="polite" className="flex flex-col gap-6">
            <Skeleton className="h-4 w-44" />
            <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-80 max-w-full" />
            </div>
            <Skeleton className="h-10 w-full max-w-md" />
            <Skeleton className="h-72 rounded-xl" />
            <span className="sr-only">Loading meeting…</span>
        </div>
    )
}

export const MeetingIdViewError = () => {
    return (
        <ErrorState
            title="Couldn't load this meeting"
            description="It may have been deleted, or something went wrong. Please try again."
            onRetry={() => window.location.reload()}
        />
    )
}
