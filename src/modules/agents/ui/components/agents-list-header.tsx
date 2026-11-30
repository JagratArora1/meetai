"use client";
import { Button } from "@/components/ui/button";
import { PlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { NewAgentDialog } from "./new-agent-dialog";
import { useAgentsFilters } from "../../hooks/use-agents-filters";
import { AgentsSearchFilter } from "./agents-search-filter";
import { DEFAULT_PAGE } from "@/constants";
import { PageHeader } from "@/components/page-header";

export const AgentsListHeader = () => {
    const[filters,setFilters] = useAgentsFilters();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const isAnyFilterModified = !!filters.search;
    const onClearFilters = () => {
        setFilters({
            search:"",
            page:DEFAULT_PAGE,
        })
    }
    return (
    <>
      <NewAgentDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      <div className="flex flex-col gap-5">
        <PageHeader
          title="Agents"
          description="Create AI agents with their own instructions. An agent joins your meeting and talks with you during the call."
          actions={
            <Button onClick={() => setIsDialogOpen(true)}>
              <PlusIcon />
              New agent
            </Button>
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          <AgentsSearchFilter />
          {isAnyFilterModified && (
            <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-muted-foreground">
              <XIcon />
              Clear
            </Button>
          )}
        </div>
      </div>
    </>
  );
};
