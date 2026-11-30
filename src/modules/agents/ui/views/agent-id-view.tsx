"use client";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRightIcon } from "lucide-react";
import { ErrorState } from "@/components/error-state";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { AgentIdViewHeader } from "../components/agent-id-view-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useConfirm } from "@/hooks/use-confirm";
import { useState } from "react";
import { UpdateAgentDialog } from "../components/update-agent-dialog";

interface Props{
    agentId:string;
};


export const AgentIdView = ({agentId}:Props) => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const [updateAgentDialogOpen,setUpdateAgentDialogOpen] = useState(false);
    const trpc = useTRPC();
    const {data} = useSuspenseQuery(trpc.agents.getOne.queryOptions({id:agentId}));
    const removeAgent = useMutation(
        trpc.agents.remove.mutationOptions({
            onSuccess: async () => {
                await queryClient.invalidateQueries(trpc.agents.getMany.queryOptions({}));
                await queryClient.invalidateQueries(
                    trpc.premium.getFreeUsage.queryOptions(),
                );
                router.push("/agents");
            },
            onError: (error) => {
                toast.error(error.message);
            },
        }),
    );
    const[RemoveConfirmation,confirmRemove] = useConfirm(
        "Delete this agent?",
        `This also removes its ${data.meetingCount} associated ${data.meetingCount === 1 ? "meeting" : "meetings"}. This can't be undone.`,
        { confirmLabel: "Delete agent", destructive: true },
    );

    const handleRemoveAgent = async () => {
        const ok = await confirmRemove();
        if (!ok) return;
        await removeAgent.mutateAsync({id:agentId});
    }
    return(
        <>
            <RemoveConfirmation />
            <UpdateAgentDialog
                open={updateAgentDialogOpen}
                onOpenChange={setUpdateAgentDialogOpen}
                initialValues={data}
            />
            <AgentIdViewHeader
                agentId={agentId}
                agentName={data.name}
                meetingCount={data.meetingCount}
                createdAt={data.createdAt}
                onEdit={()=> setUpdateAgentDialogOpen(true)}
                onRemove={handleRemoveAgent}
            />
            <div className="grid gap-6 lg:grid-cols-3">
                <section className="rounded-xl border bg-card shadow-xs lg:col-span-2">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-sm font-semibold text-foreground">Instructions</h2>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            What the agent is told to do in your meetings.
                        </p>
                    </div>
                    <p className="px-5 py-5 text-[15px] leading-7 whitespace-pre-wrap break-words text-foreground/90">
                        {data.instructions}
                    </p>
                </section>
                <section className="h-fit rounded-xl border bg-card shadow-xs">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-sm font-semibold text-foreground">Details</h2>
                    </div>
                    <dl className="divide-y text-sm">
                        <div className="flex items-center justify-between gap-4 px-5 py-3">
                            <dt className="text-muted-foreground">Meetings</dt>
                            <dd className="font-medium text-foreground tabular-nums">{data.meetingCount}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 px-5 py-3">
                            <dt className="text-muted-foreground">Created</dt>
                            <dd className="font-medium text-foreground">
                                {format(new Date(data.createdAt), "MMM d, yyyy")}
                            </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 px-5 py-3">
                            <dt className="text-muted-foreground">Last updated</dt>
                            <dd className="font-medium text-foreground">
                                {format(new Date(data.updatedAt), "MMM d, yyyy")}
                            </dd>
                        </div>
                    </dl>
                    <div className="border-t p-3">
                        <Button variant="ghost" className="w-full justify-between" asChild>
                            <Link href={`/meetings?agentId=${agentId}`}>
                                View this agent&apos;s meetings
                                <ArrowRightIcon />
                            </Link>
                        </Button>
                    </div>
                </section>
            </div>
        </>
    )
}
export const AgentsIdViewLoading = () => {
    return (
        <div role="status" aria-live="polite" className="flex flex-col gap-6">
            <Skeleton className="h-4 w-40" />
            <div className="flex items-center gap-4">
                <Skeleton className="size-14 rounded-xl" />
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-7 w-48" />
                    <Skeleton className="h-4 w-64" />
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
                <Skeleton className="h-56 rounded-xl lg:col-span-2" />
                <Skeleton className="h-56 rounded-xl" />
            </div>
            <span className="sr-only">Loading agent…</span>
        </div>
    )
}

export const AgentsIdViewError = () => {
    return (
        <ErrorState
            title="Couldn't load this agent"
            description="It may have been deleted, or something went wrong. Please try again."
            onRetry={() => window.location.reload()}
        />
    )
}
