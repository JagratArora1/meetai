"use client"
import { format } from "date-fns"
import { ColumnDef } from "@tanstack/react-table"
import type { DataTableFeatures } from "@/components/data-table"
import { MeetingGetMany } from "../../types"
import { GeneratedAvatar } from "@/components/generated-avatar"
import { ClockFadingIcon } from "lucide-react"
import { formatDuration } from "@/lib/utils"
import { StatusBadge } from "./status-badge"


export const columns: ColumnDef<DataTableFeatures, MeetingGetMany[number]>[] = [
  {
    accessorKey: "name",
    header: "Meeting",
    cell:({row}) => (
        <div className="flex min-w-0 items-center gap-3">
            <GeneratedAvatar
                variant="botttsNeutral"
                seed={row.original.agent.name}
                classname="size-9 shrink-0 rounded-lg border bg-muted"
            />
            <div className="min-w-0">
                <p className="max-w-[11rem] truncate font-medium text-foreground sm:max-w-xs lg:max-w-sm">
                    {row.original.name}
                </p>
                <p className="max-w-[11rem] truncate text-sm text-muted-foreground sm:max-w-xs">
                    with {row.original.agent.name}
                </p>
            </div>
        </div>
        )
    },
    {
        accessorKey:"status",
        header:"Status",
        cell:({row}) => <StatusBadge status={row.original.status} />,
    },
    {
        accessorKey:"duration",
        header:"Duration",
        meta:{ className:"hidden sm:table-cell" },
        cell:({row}) => (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
                <ClockFadingIcon aria-hidden className="size-4" />
                {row.original.duration ? formatDuration(row.original.duration) : "No duration"}
            </span>
        ),
    },
    {
        accessorKey:"startedAt",
        header:"Date",
        meta:{ className:"hidden lg:table-cell" },
        cell:({row}) => (
            <span className="text-sm text-muted-foreground tabular-nums">
                {row.original.startedAt
                    ? format(new Date(row.original.startedAt), "MMM d, yyyy")
                    : "Not started"}
            </span>
        ),
    },
];
