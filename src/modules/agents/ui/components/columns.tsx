"use client"

import { format } from "date-fns"
import { ColumnDef } from "@tanstack/react-table"
import type { DataTableFeatures } from "@/components/data-table"
import { AgentsGetMany } from "../../types"
import { GeneratedAvatar } from "@/components/generated-avatar"
import { VideoIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"


export const columns: ColumnDef<DataTableFeatures, AgentsGetMany[number]>[] = [
  {
    accessorKey: "name",
    header: "Agent",
    cell:({row}) => (
        <div className="flex min-w-0 items-center gap-3">
            <GeneratedAvatar
                variant="botttsNeutral"
                seed={row.original.name}
                classname="size-9 shrink-0 rounded-lg border bg-muted"
            />
            <div className="min-w-0">
                <p className="max-w-[12rem] truncate font-medium text-foreground sm:max-w-xs">
                    {row.original.name}
                </p>
                <p className="max-w-[12rem] truncate text-sm text-muted-foreground sm:max-w-sm lg:max-w-md">
                    {row.original.instructions}
                </p>
            </div>
        </div>
        )
    },
    {
        accessorKey:"meetingCount",
        header:"Meetings",
        cell:({row}) => (
            <Badge variant="secondary" className="gap-1.5 rounded-full px-2.5 font-medium text-secondary-foreground [&>svg]:size-3.5">
                <VideoIcon className="text-muted-foreground" />
                <span className="tabular-nums">{row.original.meetingCount}</span>
                {row.original.meetingCount === 1 ? "meeting" : "meetings"}
            </Badge>
        )
    },
    {
        accessorKey:"createdAt",
        header:"Created",
        meta:{ className:"hidden md:table-cell" },
        cell:({row}) => (
            <span className="text-sm text-muted-foreground tabular-nums">
                {format(new Date(row.original.createdAt), "MMM d, yyyy")}
            </span>
        )
    },
]
