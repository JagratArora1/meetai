import { useState } from "react";
import { format } from "date-fns";
import { FileTextIcon, SearchIcon, SearchXIcon } from "lucide-react";
import Highlighter from "react-highlight-words";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar,AvatarImage } from "@/components/ui/avatar";
import { EmptyState } from "@/components/empty-state";
import { generateAvatarUri } from "@/lib/avatar";

interface Props{
    meetingId:string;
}

const TranscriptSkeleton = () => (
    <div role="status" aria-live="polite" className="flex flex-col gap-6 px-5 py-6 sm:px-8">
        {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex gap-3">
                <Skeleton className="size-8 shrink-0 rounded-full" />
                <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-3.5 w-40" />
                    <Skeleton className="h-3 w-full max-w-xl" />
                    <Skeleton className="h-3 w-2/3 max-w-md" />
                </div>
            </div>
        ))}
        <span className="sr-only">Loading transcript…</span>
    </div>
);

export const Transcript = ({meetingId}:Props) => {
    const trpc = useTRPC();
    const {data, isLoading, isError} = useQuery(trpc.meetings.getTranscript.queryOptions({id:meetingId}))
    const [searchQuery,setSearchQuery] = useState("");
    const filteredData = (data ?? []).filter((item) =>
        item.text.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
    const hasTranscript = (data ?? []).length > 0;
    return(
        <section className="rounded-xl border bg-card shadow-xs">
            <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <div>
                    <h2 className="text-sm font-semibold text-foreground">Transcript</h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        {hasTranscript
                            ? `${data?.length} ${data?.length === 1 ? "entry" : "entries"} from the call`
                            : "Everything that was said in the call"}
                    </p>
                </div>
                <div className="relative w-full sm:w-64">
                    <SearchIcon
                        aria-hidden
                        className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        placeholder="Search transcript"
                        aria-label="Search transcript"
                        className="h-9 pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        disabled={!hasTranscript}
                    />
                </div>
            </div>
            {isLoading ? (
                <TranscriptSkeleton />
            ) : isError ? (
                <p role="alert" className="px-5 py-10 text-center text-sm text-muted-foreground">
                    Couldn&apos;t load the transcript. Refresh the page to try again.
                </p>
            ) : !hasTranscript ? (
                <EmptyState
                    className="border-0 bg-transparent"
                    icon={FileTextIcon}
                    title="No transcript available"
                    description="There is no transcript for this meeting."
                />
            ) : filteredData.length === 0 ? (
                <EmptyState
                    className="border-0 bg-transparent"
                    icon={SearchXIcon}
                    title="No matches"
                    description={`Nothing in the transcript matches “${searchQuery}”.`}
                />
            ) : (
                <ol className="flex flex-col px-3 py-4 sm:px-6">
                    {filteredData.map((item) => {
                        return(
                            <li key={item.start_ts} className="flex gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-muted/50">
                                <Avatar className="mt-0.5 size-8 shrink-0">
                                    <AvatarImage
                                        src={String(item.user.image ?? generateAvatarUri({seed:item.user.name , variant:"initials"}))}
                                        alt=""
                                    />
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-baseline gap-2">
                                        <p className="truncate text-sm font-semibold text-foreground">{item.user.name}</p>
                                        <time className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                                            {format(
                                                new Date(0,0,0,0,0,0,item.start_ts),
                                                "mm:ss"
                                            )}
                                        </time>
                                    </div>
                                    <Highlighter
                                        className="mt-0.5 block text-[15px] leading-7 text-foreground/90"
                                        highlightClassName="rounded-sm bg-primary/20 px-0.5 text-foreground"
                                        searchWords={[searchQuery]}
                                        autoEscape={true}
                                        textToHighlight={item.text}
                                    />
                                </div>
                            </li>
                        )
                    })}
                </ol>
            )}
        </section>
    )
}
