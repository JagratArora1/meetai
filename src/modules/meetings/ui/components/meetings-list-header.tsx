"use client";
import { Button } from "@/components/ui/button";
import { PlusIcon, XIcon } from "lucide-react";
import { NewMeetingDialog } from "./new-meeting-dialog";
import { useState } from "react";
import { MeetingsSearchFilter } from "./meetings-search-filter";
import { StatusFilter } from "./status-filter";
import { AgentIdFilter } from "./agent-id-filter";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { DEFAULT_PAGE } from "@/constants";
import { PageHeader } from "@/components/page-header";

export const MeetingsListHeader = () => {
  const [filters,setFilters] = useMeetingsFilters();
  const [isDialogOpen,setIsDialogOpen] = useState(false);
  const isAnyFilterModified = !!filters.status || !!filters.search || !!filters.agentId;
  const onClearFilters = () => {
    setFilters({
      status:null,
      agentId:"",
      search:"",
      page:DEFAULT_PAGE,
    })
  }
    return (
    <>
      <NewMeetingDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      <div className="flex flex-col gap-5">
        <PageHeader
          title="Meetings"
          description="Every call with your agents, with its summary, transcript and recording once it ends."
          actions={
            <Button onClick={() => setIsDialogOpen(true)}>
              <PlusIcon />
              New meeting
            </Button>
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          <MeetingsSearchFilter />
          <div className="flex w-full gap-2 sm:w-auto">
            <StatusFilter />
            <AgentIdFilter />
          </div>
          {isAnyFilterModified && (
            <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-muted-foreground">
              <XIcon />
              Clear filters
            </Button>
          )}
        </div>
      </div>
    </>
  );
};
