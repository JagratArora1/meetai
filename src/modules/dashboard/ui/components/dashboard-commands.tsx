import { CommandResponsiveDialog, CommandInput, CommandItem, CommandList, CommandGroup, CommandEmpty, CommandSeparator } from "@/components/ui/command";
import { Dispatch, SetStateAction,useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { BotIcon, HouseIcon, SparklesIcon, VideoIcon } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { StatusBadge } from "@/modules/meetings/ui/components/status-badge";

interface Props {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
}

const pages = [
    { label: "Home", href: "/", icon: HouseIcon },
    { label: "Meetings", href: "/meetings", icon: VideoIcon },
    { label: "Agents", href: "/agents", icon: BotIcon },
    { label: "Upgrade", href: "/upgrade", icon: SparklesIcon },
];

export const DashboardCommand = ({open,setOpen}:Props) => {
    const router = useRouter();
    const [search,setSearch] = useState("");
    const trpc = useTRPC();
    const meetings = useQuery(
        trpc.meetings.getMany.queryOptions({
            search,
            pageSize:100,
        })
    )
    const agents = useQuery(
        trpc.agents.getMany.queryOptions({
            search,
            pageSize:100,
        })
    )
    const go = (href: string) => {
        router.push(href);
        setOpen(false);
    };
    // Filtering is done by the server for meetings and agents, so filter the pages here too.
    const matchingPages = pages.filter((page) =>
        page.label.toLowerCase().includes(search.trim().toLowerCase())
    );
    const meetingItems = meetings.data?.items ?? [];
    const agentItems = agents.data?.items ?? [];
    const isLoading = meetings.isLoading || agents.isLoading;
    return (
        <CommandResponsiveDialog
            title="Search"
            description="Find a meeting, an agent or a page"
            shouldFilter={false}
            open={open}
            onOpenChange={setOpen}
        >
            <CommandInput placeholder="Find a meeting or agent..." value={search} onValueChange={(value) => setSearch(value)}/>
            <CommandList>
                <CommandEmpty>
                    {isLoading ? "Searching…" : "No meetings or agents found"}
                </CommandEmpty>
                {matchingPages.length > 0 && (
                    <CommandGroup heading="Go to">
                        {matchingPages.map((page) => (
                            <CommandItem
                                key={page.href}
                                value={`page-${page.href}`}
                                onSelect={() => go(page.href)}
                            >
                                <page.icon />
                                {page.label}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                )}
                {matchingPages.length > 0 && (meetingItems.length > 0 || agentItems.length > 0) && <CommandSeparator />}
                {meetingItems.length > 0 && (
                    <CommandGroup heading="Meetings">
                        {meetingItems.map((meeting) => (
                            <CommandItem
                                onSelect={() => go(`/meetings/${meeting.id}`)}
                                key={meeting.id}
                                value={`meeting-${meeting.id}`}
                            >
                                <VideoIcon />
                                <span className="min-w-0 flex-1 truncate">{meeting.name}</span>
                                <span className="hidden max-w-32 truncate text-xs text-muted-foreground sm:inline">
                                    {meeting.agent.name}
                                </span>
                                <StatusBadge status={meeting.status} className="hidden sm:inline-flex" />
                            </CommandItem>
                        ))}
                    </CommandGroup>
                )}
                {agentItems.length > 0 && (
                    <CommandGroup heading="Agents">
                        {agentItems.map((agent) => (
                            <CommandItem
                                onSelect={() => go(`/agents/${agent.id}`)}
                                key={agent.id}
                                value={`agent-${agent.id}`}
                            >
                                <GeneratedAvatar
                                    seed={agent.name}
                                    variant="botttsNeutral"
                                    classname="size-5 rounded-md"
                                />
                                <span className="min-w-0 flex-1 truncate">{agent.name}</span>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                    {agent.meetingCount} {agent.meetingCount === 1 ? "meeting" : "meetings"}
                                </span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                )}
            </CommandList>
        </CommandResponsiveDialog>
    );
}
