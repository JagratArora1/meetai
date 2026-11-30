import { Breadcrumb,BreadcrumbItem,BreadcrumbLink,BreadcrumbList,BreadcrumbPage,BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarIcon, EllipsisIcon, PencilIcon, Trash2Icon, VideoIcon } from "lucide-react";
import { DropdownMenu,DropdownMenuItem,DropdownMenuContent,DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { GeneratedAvatar } from "@/components/generated-avatar";

interface Props{
    agentId:string;
    agentName:string;
    meetingCount:number;
    createdAt:string | Date;
    onEdit:() => void;
    onRemove:() => void;
}

export const AgentIdViewHeader = ({
    agentName,
    meetingCount,
    createdAt,
    onEdit,
    onRemove,
}: Props) => {
    return(
    <div className="flex flex-col gap-5">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/agents">
                            Agents
                        </Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                    <BreadcrumbPage className="block max-w-[14rem] truncate sm:max-w-md">
                        {agentName}
                    </BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
                <GeneratedAvatar
                    variant="botttsNeutral"
                    seed={agentName}
                    classname="size-14 shrink-0 rounded-xl border bg-muted shadow-xs"
                />
                <div className="min-w-0">
                    <h1 className="truncate text-2xl font-semibold tracking-tight text-foreground">
                        {agentName}
                    </h1>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <VideoIcon aria-hidden className="size-4" />
                            <span className="tabular-nums">{meetingCount}</span>
                            {meetingCount === 1 ? "meeting" : "meetings"}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarIcon aria-hidden className="size-4" />
                            Created {format(new Date(createdAt), "MMM d, yyyy")}
                        </span>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2">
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
                            Delete agent
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    </div>
    )
}
