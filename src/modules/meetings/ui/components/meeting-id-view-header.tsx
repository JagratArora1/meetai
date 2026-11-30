import { Breadcrumb,BreadcrumbItem,BreadcrumbLink,BreadcrumbList,BreadcrumbPage,BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarIcon, ClockFadingIcon, EllipsisIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { DropdownMenu,DropdownMenuItem,DropdownMenuContent,DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { formatDuration } from "@/lib/utils";
import { MeetingGetOne } from "../../types";
import { StatusBadge } from "./status-badge";

interface Props{
    meeting:MeetingGetOne;
    onEdit:() => void;
    onRemove:() => void;
}

export const MeetingIdViewHeader = ({
    meeting,
    onEdit,
    onRemove,
}: Props) => {
    return(
    <div className="flex flex-col gap-5">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/meetings">
                            Meetings
                        </Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                    <BreadcrumbPage className="block max-w-[14rem] truncate sm:max-w-md">
                        {meeting.name}
                    </BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight text-foreground">
                        {meeting.name}
                    </h1>
                    <StatusBadge status={meeting.status} />
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                    <Link
                        href={`/agents/${meeting.agent.id}`}
                        className="inline-flex items-center gap-1.5 rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        <GeneratedAvatar
                            variant="botttsNeutral"
                            seed={meeting.agent.name}
                            classname="size-5 rounded-md"
                        />
                        {meeting.agent.name}
                    </Link>
                    {meeting.startedAt ? (
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarIcon aria-hidden className="size-4" />
                            {format(new Date(meeting.startedAt), "PPP")}
                        </span>
                    ) : null}
                    {meeting.duration ? (
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <ClockFadingIcon aria-hidden className="size-4" />
                            {formatDuration(meeting.duration)}
                        </span>
                    ) : null}
                </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
                <Button variant="outline" onClick={onEdit}>
                    <PencilIcon />
                    Edit
                </Button>
                <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon" aria-label="More actions">
                            <EllipsisIcon />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem variant="destructive" onClick={onRemove}>
                            <Trash2Icon />
                            Delete meeting
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    </div>
    )
}
