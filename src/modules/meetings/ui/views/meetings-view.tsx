"use client";

import { useState } from "react";
import { PlusIcon, SearchXIcon, VideoIcon } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { DataTableSkeleton } from "@/components/data-table-skeleton";
import { ErrorState } from "@/components/error-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { columns } from "../components/columns";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { DataPagination } from "@/components/data-pagination";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants";
import { NewMeetingDialog } from "../components/new-meeting-dialog";

export const MeetingsView = () => {
    const trpc = useTRPC();
    const router = useRouter();
    const [filters,setFilters] = useMeetingsFilters();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const {data} = useSuspenseQuery(trpc.meetings.getMany.queryOptions({
        ...filters,
    }));
    const isFiltered = !!filters.search || !!filters.status || !!filters.agentId;

    if (data.items.length === 0) {
        if (data.total === 0 && !isFiltered) {
            return (
                <>
                    <NewMeetingDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
                    <EmptyState
                        icon={VideoIcon}
                        title="Create your first meeting"
                        description="Schedule a meeting with one of your agents. When it ends, you get a summary, the transcript and the recording here."
                        action={
                            <Button onClick={() => setIsDialogOpen(true)}>
                                <PlusIcon />
                                New meeting
                            </Button>
                        }
                    />
                </>
            );
        }
        return (
            <EmptyState
                icon={SearchXIcon}
                title="No meetings found"
                description={
                    isFiltered
                        ? "No meetings match these filters. Try changing or clearing them."
                        : "There are no meetings on this page."
                }
                action={
                    <Button
                        variant="outline"
                        onClick={() =>
                            setFilters({ search: "", status: null, agentId: "", page: DEFAULT_PAGE })
                        }
                    >
                        {isFiltered ? "Clear filters" : "Go to the first page"}
                    </Button>
                }
            />
        );
    }

    return(
        <div className="flex flex-col gap-4">
            <DataTable data={data.items} columns={columns} onRowClick={(row) => router.push(`/meetings/${row.id}`)} />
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
export const MeetingsViewLoading = () => {
    return (
        <DataTableSkeleton />
    )
}

export const MeetingsViewError = () => {
    return (
        <ErrorState
            title="Couldn't load your meetings"
            description="Something went wrong while loading your meetings. Please try again."
            onRetry={() => window.location.reload()}
        />
    )
}
