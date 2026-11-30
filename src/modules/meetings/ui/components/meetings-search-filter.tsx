import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DEFAULT_PAGE } from "@/constants";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";

export const MeetingsSearchFilter = () => {
    const[filters,setFilters] = useMeetingsFilters();
    return(
        <div className="relative w-full sm:w-72">
            <SearchIcon
                aria-hidden
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
                placeholder="Search meetings by name"
                aria-label="Search meetings by name"
                className="h-9 bg-card pl-8 shadow-xs"
                value={filters.search}
                // A new search starts again from the first page.
                onChange={(e) => setFilters({search: e.target.value, page: DEFAULT_PAGE})}
            />
        </div>
    )
}
