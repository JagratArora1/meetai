import { ScrollArea,ScrollBar } from "@/components/ui/scroll-area";
import { Tabs,TabsContent,TabsList,TabsTrigger } from "@/components/ui/tabs";
import { MeetingGetOne } from "../../types";
import { BookOpenTextIcon,SparklesIcon,FileTextIcon,FileVideoIcon,ClockFadingIcon, CalendarIcon } from "lucide-react";
import Link from "next/link";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { EmptyState } from "@/components/empty-state";
import { format } from "date-fns";
import { formatDuration } from "@/lib/utils";
import { Transcript } from "./transcript";
import { ChatProvider } from "./chat-provider";
import { SummaryMarkdown } from "./summary-markdown";

interface Props{
    data:MeetingGetOne;
}

const tabs = [
    { value: "summary", label: "Summary", icon: BookOpenTextIcon },
    { value: "transcript", label: "Transcript", icon: FileTextIcon },
    { value: "recording", label: "Recording", icon: FileVideoIcon },
    { value: "chat", label: "Ask AI", icon: SparklesIcon },
] as const;

export const CompletedState = ({data}:Props) => {
    return(
        <Tabs defaultValue="summary" className="gap-6">
            <ScrollArea className="w-full">
                <TabsList variant="underline">
                    {tabs.map((tab) => (
                        <TabsTrigger key={tab.value} value={tab.value} variant="underline">
                            <tab.icon />
                            {tab.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <TabsContent value="summary">
                <section className="rounded-xl border bg-card shadow-xs">
                    <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                        <div className="flex items-center gap-2">
                            <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <SparklesIcon aria-hidden className="size-4" />
                            </div>
                            <div>
                                <h2 className="text-sm font-semibold text-foreground">General summary</h2>
                                <p className="text-xs text-muted-foreground">Written by AI from the meeting transcript</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            <Link
                                href={`/agents/${data.agent.id}`}
                                className="inline-flex items-center gap-1.5 rounded-sm text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                <GeneratedAvatar
                                    variant="botttsNeutral"
                                    seed={data.agent.name}
                                    classname="size-5 rounded-md"
                                />
                                {data.agent.name}
                            </Link>
                            {data.startedAt ? (
                                <span className="inline-flex items-center gap-1.5">
                                    <CalendarIcon aria-hidden className="size-4" />
                                    {format(new Date(data.startedAt),"PPP")}
                                </span>
                            ) : null}
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                                <ClockFadingIcon aria-hidden className="size-4" />
                                {data.duration ? formatDuration(data.duration) : "No duration"}
                            </span>
                        </div>
                    </div>
                    <div className="px-5 py-6 sm:px-8 sm:py-8">
                        <div className="max-w-3xl">
                            {data.summary ? (
                                <SummaryMarkdown>{data.summary}</SummaryMarkdown>
                            ) : (
                                <p className="text-sm text-muted-foreground">No summary was saved for this meeting.</p>
                            )}
                        </div>
                    </div>
                </section>
            </TabsContent>
            <TabsContent value="transcript">
                <Transcript meetingId={data.id} />
            </TabsContent>
            <TabsContent value="recording">
                {data.recordingUrl ? (
                    <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
                        <div className="border-b px-5 py-4">
                            <h2 className="text-sm font-semibold text-foreground">Recording</h2>
                            <p className="mt-0.5 text-xs text-muted-foreground">The full video of the call.</p>
                        </div>
                        <div className="p-3 sm:p-4">
                            <video
                                src={data.recordingUrl}
                                className="aspect-video w-full rounded-lg bg-black"
                                controls
                                preload="metadata"
                            />
                        </div>
                    </section>
                ) : (
                    <EmptyState
                        variant="card"
                        icon={FileVideoIcon}
                        title="No recording available"
                        description="The recording for this meeting isn't available."
                    />
                )}
            </TabsContent>
            <TabsContent value="chat">
                <ChatProvider meetingId={data.id} meetingName={data.name} />
            </TabsContent>
        </Tabs>
    )
}
