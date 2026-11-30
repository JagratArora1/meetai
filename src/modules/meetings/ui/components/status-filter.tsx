import { CommandSelect } from "@/components/command-select";
import { DEFAULT_PAGE } from "@/constants";
import { cn } from "@/lib/utils";
import { MeetingStatus } from "../../types";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { meetingStatusConfig } from "./status-badge";

const statusOrder = [
    MeetingStatus.Upcoming,
    MeetingStatus.Active,
    MeetingStatus.Processing,
    MeetingStatus.Completed,
    MeetingStatus.Cancelled,
];

const options = statusOrder.map((status) => {
    const config = meetingStatusConfig[status];
    const Icon = config.icon;
    return {
        id: status,
        value: status,
        children: (
            <div className="flex items-center gap-x-2">
                <Icon className={cn("size-4", config.textClassName)} />
                {config.label}
            </div>
        ),
    };
});

export const StatusFilter = () => {
    const [filters,setFilters] = useMeetingsFilters();
    return(
        <CommandSelect
            placeholder="Status"
            className="h-9 flex-1 bg-card sm:w-40 sm:flex-none"
            options={options}
            onSelect={(value) => setFilters({status:value as MeetingStatus, page: DEFAULT_PAGE})}
            value={filters.status ?? ""}
            onSearch={() => {}}
        />
    )
}
