import Link from "next/link";
import { SparklesIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_FREE_AGENTS,MAX_FREE_MEETINGS } from "@/modules/premium/constants";

interface UsageRowProps {
    label: string;
    used: number;
    max: number;
}

const UsageRow = ({ label, used, max }: UsageRowProps) => {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium text-foreground tabular-nums">
                    {used}/{max}
                </span>
            </div>
            <Progress
                value={Math.min((used / max) * 100, 100)}
                aria-label={`${label}: ${used} of ${max} used`}
                className="h-1.5 bg-primary/15"
            />
        </div>
    );
};

/** Free-plan usage in the sidebar. Hidden for subscribers (the query returns null) and when collapsed. */
export const DashboardTrial = () => {
    const trpc = useTRPC();
    const {data} = useQuery(trpc.premium.getFreeUsage.queryOptions());
    if(!data) return null;
    return (
        <div className="flex flex-col gap-3 rounded-xl border border-sidebar-border bg-background/70 p-3 shadow-xs group-data-[collapsible=icon]:hidden">
            <div className="flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <SparklesIcon className="size-3.5" />
                </div>
                <p className="text-sm font-medium text-foreground">Free plan</p>
            </div>
            <UsageRow label="Agents" used={data.agentCount} max={MAX_FREE_AGENTS} />
            <UsageRow label="Meetings" used={data.meetingCount} max={MAX_FREE_MEETINGS} />
            <Button asChild size="sm" className="w-full">
                <Link href="/upgrade">
                    Upgrade
                </Link>
            </Button>
        </div>
    )
}
