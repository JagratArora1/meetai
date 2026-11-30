"use client";
import { useState } from "react";
import { BotIcon, PlusIcon, SearchXIcon } from "lucide-react";
import { ErrorState } from "@/components/error-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { DataTable } from "@/components/data-table";
import { DataTableSkeleton } from "@/components/data-table-skeleton";
import { DataPagination } from "@/components/data-pagination";
import { columns } from "../components/columns";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants";
import { useAgentsFilters } from "../../hooks/use-agents-filters";
import { NewAgentDialog } from "../components/new-agent-dialog";
import { useRouter } from "next/navigation";

export const AgentsView = () => {
    const router=useRouter();
    const [filters,setFilters] =useAgentsFilters();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const trpc = useTRPC();
    const {data} =useSuspenseQuery(trpc.agents.getMany.queryOptions({...filters,}));

    if (data.items.length === 0) {
        // No agents at all: invite the user to create one. Otherwise the search (or a page
        // number past the end) matched nothing.
        if (data.total === 0 && !filters.search) {
            return (
                <>
                    <NewAgentDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
                    <EmptyState
                        icon={BotIcon}
                        title="Create your first agent"
                        description="Create an agent to join your meetings. Each agent follows your instructions and can talk with participants during the call."
                        action={
                            <Button onClick={() => setIsDialogOpen(true)}>
                                <PlusIcon />
                                New agent
                            </Button>
                        }
                    />
                </>
            );
        }
        return (
            <EmptyState
                icon={SearchXIcon}
                title="No agents found"
                description={
                    filters.search
                        ? `No agent names match “${filters.search}”. Try another search.`
                        : "There are no agents on this page."
                }
                action={
                    <Button variant="outline" onClick={() => setFilters({ search: "", page: DEFAULT_PAGE })}>
                        {filters.search ? "Clear search" : "Go to the first page"}
                    </Button>
                }
            />
        );
    }

    return(
        <div className="flex flex-col gap-4">
            <DataTable data={data.items} columns={columns} onRowClick={(row) => router.push(`/agents/${row.id}`)} />
            <DataPagination
                page={filters.page}
                totalPages={data.totalPages}
                total={data.total}
                pageSize={DEFAULT_PAGE_SIZE}
                onPageChange={(page) => setFilters({page})}
            />
        </div>
    )
}

export const AgentsViewLoading = () => {
    return (
        <DataTableSkeleton />
    )
}

export const AgentsViewError = () => {
    return (
        <ErrorState
            title="Couldn't load your agents"
            description="Something went wrong while loading your agents. Please try again."
            onRetry={() => window.location.reload()}
        />
    )
}
