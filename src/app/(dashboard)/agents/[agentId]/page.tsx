import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AgentIdView, AgentsIdViewError, AgentsIdViewLoading } from "@/modules/agents/ui/views/agent-id-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { HydrationBoundary,dehydrate } from "@tanstack/react-query";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

export const metadata: Metadata = { title: "Agent" };

interface Props{
    params:Promise<{agentId:string}>
};

const Page = async ({params}:Props) => {
    const {agentId} = await params;
    const session = await auth.api.getSession({
        headers:await headers()
    })
    if(!session){
        redirect("/sign-in")
    }
    const queryClient=getQueryClient();
    void queryClient.prefetchQuery(
        trpc.agents.getOne.queryOptions({id:agentId}),
    );
    return(
        <HydrationBoundary state={dehydrate(queryClient)}>
            <Suspense fallback={<AgentsIdViewLoading/>}>
                <ErrorBoundary fallback={<AgentsIdViewError/>}>
                    <AgentIdView agentId={agentId} />
                </ErrorBoundary>
            </Suspense>
        </HydrationBoundary>
    )
}
export default Page;