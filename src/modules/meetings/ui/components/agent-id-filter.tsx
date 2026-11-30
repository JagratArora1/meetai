import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { CommandSelect } from "@/components/command-select";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { DEFAULT_PAGE } from "@/constants";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";

export const AgentIdFilter = () => {
    const [filters,setFilters] = useMeetingsFilters();
    const trpc = useTRPC();
    const [agentSearch,setAgentSearch] = useState("");
    const {data} = useQuery(
        trpc.agents.getMany.queryOptions({
            pageSize:100,
            search:agentSearch,
        })
    );

    return(
        <CommandSelect
            className="h-9 flex-1 bg-card sm:w-48 sm:flex-none"
            placeholder="Agent"
            options={(data?.items ?? []).map((agent) => ({
                id:agent.id,
                value:agent.id,
                children:(
                    <div className="flex min-w-0 items-center gap-x-2">
                        <GeneratedAvatar seed={agent.name} variant="botttsNeutral" classname="size-5 shrink-0 rounded-md" />
                        <span className="truncate">{agent.name}</span>
                    </div>
                )
            }))}
            onSelect={(value) => setFilters({agentId:value, page: DEFAULT_PAGE})}
            onSearch={setAgentSearch}
            value={filters.agentId ?? ""}
        />
    )
}
