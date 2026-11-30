"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import {
  BotIcon,
  CircleCheckIcon,
  ChevronRightIcon,
  ClockArrowUpIcon,
  PlusIcon,
  VideoIcon,
} from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { cn } from "@/lib/utils";
import { NewAgentDialog } from "@/modules/agents/ui/components/new-agent-dialog";
import { NewMeetingDialog } from "@/modules/meetings/ui/components/new-meeting-dialog";
import { StatusBadge } from "@/modules/meetings/ui/components/status-badge";
import { MeetingStatus } from "@/modules/meetings/types";
import {
  InlineEmpty,
  InlineError,
  ListSkeleton,
  SectionCard,
  StatCard,
} from "../components/home-cards";

const meetingDate = (meeting: { startedAt: string | Date | null; createdAt: string | Date }) => {
  // Without a data transformer, dates arrive from tRPC as ISO strings.
  if (meeting.startedAt) {
    return `Started ${formatDistanceToNow(new Date(meeting.startedAt), { addSuffix: true })}`;
  }
  return `Created ${formatDistanceToNow(new Date(meeting.createdAt), { addSuffix: true })}`;
};

interface StepProps {
  index: number;
  title: string;
  description: string;
  done: boolean;
  action?: React.ReactNode;
}

const Step = ({ index, title, description, done, action }: StepProps) => {
  return (
    <li className="flex items-start gap-4 rounded-lg p-3">
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums",
          done ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground",
        )}
      >
        {done ? <CircleCheckIcon aria-hidden className="size-4" /> : index}
        <span className="sr-only">{done ? "Done" : "To do"}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm font-medium", done ? "text-muted-foreground line-through decoration-muted-foreground/50" : "text-foreground")}>
          {title}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
      {!done && action ? <div className="shrink-0">{action}</div> : null}
    </li>
  );
};

export const HomeView = () => {
  const trpc = useTRPC();
  const { data: session } = authClient.useSession();
  const [agentDialogOpen, setAgentDialogOpen] = useState(false);
  const [meetingDialogOpen, setMeetingDialogOpen] = useState(false);

  // Everything here comes from the existing list procedures; `total` gives the counts.
  const recentMeetings = useQuery(trpc.meetings.getMany.queryOptions({ pageSize: 5 }));
  const upcomingMeetings = useQuery(
    trpc.meetings.getMany.queryOptions({ status: MeetingStatus.Upcoming, pageSize: 3 }),
  );
  const completedMeetings = useQuery(
    trpc.meetings.getMany.queryOptions({ status: MeetingStatus.Completed, pageSize: 1 }),
  );
  const agents = useQuery(trpc.agents.getMany.queryOptions({ pageSize: 4 }));

  const firstName = session?.user.name?.split(" ")[0];
  const agentTotal = agents.data?.total;
  const meetingTotal = recentMeetings.data?.total;
  const completedTotal = completedMeetings.data?.total;
  const nextUpcoming = upcomingMeetings.data?.items[0];
  const showGettingStarted = completedTotal === 0;
  const stepsDone = [!!agentTotal, !!meetingTotal, !!completedTotal].filter(Boolean).length;

  return (
    <>
      <NewAgentDialog open={agentDialogOpen} onOpenChange={setAgentDialogOpen} />
      <NewMeetingDialog open={meetingDialogOpen} onOpenChange={setMeetingDialogOpen} />

      <PageHeader
        title={firstName ? `Welcome back, ${firstName}` : "Welcome back"}
        description="An overview of your AI agents and meetings."
        actions={
          <>
            <Button variant="outline" onClick={() => setAgentDialogOpen(true)}>
              <BotIcon />
              New agent
            </Button>
            <Button onClick={() => setMeetingDialogOpen(true)}>
              <PlusIcon />
              New meeting
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Agents"
          value={agentTotal}
          hint="View your agents"
          icon={BotIcon}
          href="/agents"
          isLoading={agents.isLoading}
        />
        <StatCard
          label="Meetings"
          value={meetingTotal}
          hint="View all meetings"
          icon={VideoIcon}
          href="/meetings"
          isLoading={recentMeetings.isLoading}
        />
        <StatCard
          label="Completed"
          value={completedTotal}
          hint="Summaries ready to read"
          icon={CircleCheckIcon}
          href={`/meetings?status=${MeetingStatus.Completed}`}
          isLoading={completedMeetings.isLoading}
        />
        <StatCard
          label="Ready to start"
          value={upcomingMeetings.data?.total}
          hint="Upcoming meetings"
          icon={ClockArrowUpIcon}
          href={`/meetings?status=${MeetingStatus.Upcoming}`}
          isLoading={upcomingMeetings.isLoading}
        />
      </div>

      {showGettingStarted && (
        <SectionCard
          title="Get started"
          description="Talk with your AI agent in three steps."
          action={
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground tabular-nums">
              {stepsDone} of 3 done
            </span>
          }
        >
          <ol className="grid gap-1 lg:grid-cols-3">
            <Step
              index={1}
              title="Create an agent"
              description="Give it a name and instructions, such as a tutor or an interviewer."
              done={!!agentTotal}
              action={
                <Button size="sm" variant="outline" onClick={() => setAgentDialogOpen(true)}>
                  Create
                </Button>
              }
            />
            <Step
              index={2}
              title="Schedule a meeting"
              description="Create a meeting and pick the agent that should join it."
              done={!!meetingTotal}
              action={
                <Button size="sm" variant="outline" onClick={() => setMeetingDialogOpen(true)}>
                  Schedule
                </Button>
              }
            />
            <Step
              index={3}
              title="Start the call"
              description="Talk with your agent. The summary, transcript and recording follow."
              done={!!completedTotal}
              action={
                nextUpcoming ? (
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/meetings/${nextUpcoming.id}`}>Open</Link>
                  </Button>
                ) : undefined
              }
            />
          </ol>
        </SectionCard>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard
          title="Recent meetings"
          description="Your latest meetings and their status."
          className="lg:col-span-2"
          action={
            <Button variant="ghost" size="sm" asChild className="-my-1 text-muted-foreground">
              <Link href="/meetings">
                View all
                <ChevronRightIcon />
              </Link>
            </Button>
          }
        >
          {recentMeetings.isLoading ? (
            <ListSkeleton rows={5} />
          ) : recentMeetings.isError ? (
            <InlineError message="Couldn't load your meetings. Refresh the page to try again." />
          ) : recentMeetings.data && recentMeetings.data.items.length > 0 ? (
            <ul className="flex flex-col">
              {recentMeetings.data.items.map((meeting) => (
                <li key={meeting.id}>
                  <Link
                    href={`/meetings/${meeting.id}`}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <GeneratedAvatar
                      seed={meeting.agent.name}
                      variant="botttsNeutral"
                      classname="size-9 rounded-lg border bg-muted"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{meeting.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {meeting.agent.name} · {meetingDate(meeting)}
                      </p>
                    </div>
                    <StatusBadge status={meeting.status} className="hidden sm:inline-flex" />
                    <ChevronRightIcon
                      aria-hidden
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <InlineEmpty
              icon={VideoIcon}
              title="No meetings yet"
              description="Create a meeting, pick an agent and start the call."
              action={
                <Button size="sm" onClick={() => setMeetingDialogOpen(true)}>
                  <PlusIcon />
                  New meeting
                </Button>
              }
            />
          )}
        </SectionCard>

        <div className="flex flex-col gap-6">
          <SectionCard title="Ready to start" description="Meetings that haven't started yet.">
            {upcomingMeetings.isLoading ? (
              <ListSkeleton rows={2} />
            ) : upcomingMeetings.isError ? (
              <InlineError message="Couldn't load upcoming meetings." />
            ) : upcomingMeetings.data && upcomingMeetings.data.items.length > 0 ? (
              <ul className="flex flex-col">
                {upcomingMeetings.data.items.map((meeting) => (
                  <li key={meeting.id} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/meetings/${meeting.id}`}
                        className="block truncate text-sm font-medium text-foreground underline-offset-4 hover:underline"
                      >
                        {meeting.name}
                      </Link>
                      <p className="truncate text-xs text-muted-foreground">with {meeting.agent.name}</p>
                    </div>
                    <Button size="sm" asChild>
                      <Link href={`/call/${meeting.id}`} aria-label={`Start ${meeting.name}`}>
                        <VideoIcon />
                        Start
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <InlineEmpty
                icon={ClockArrowUpIcon}
                title="Nothing scheduled"
                description="New meetings appear here until you start them."
              />
            )}
          </SectionCard>

          <SectionCard
            title="Your agents"
            action={
              <Button variant="ghost" size="sm" asChild className="-my-1 text-muted-foreground">
                <Link href="/agents">
                  View all
                  <ChevronRightIcon />
                </Link>
              </Button>
            }
          >
            {agents.isLoading ? (
              <ListSkeleton rows={3} />
            ) : agents.isError ? (
              <InlineError message="Couldn't load your agents." />
            ) : agents.data && agents.data.items.length > 0 ? (
              <ul className="flex flex-col">
                {agents.data.items.map((agent) => (
                  <li key={agent.id}>
                    <Link
                      href={`/agents/${agent.id}`}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <GeneratedAvatar
                        seed={agent.name}
                        variant="botttsNeutral"
                        classname="size-8 rounded-lg border bg-muted"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                        {agent.name}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {agent.meetingCount} {agent.meetingCount === 1 ? "meeting" : "meetings"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <InlineEmpty
                icon={BotIcon}
                title="No agents yet"
                description="Agents join your meetings and follow your instructions."
                action={
                  <Button size="sm" variant="outline" onClick={() => setAgentDialogOpen(true)}>
                    <PlusIcon />
                    New agent
                  </Button>
                }
              />
            )}
          </SectionCard>
        </div>
      </div>
    </>
  );
};
