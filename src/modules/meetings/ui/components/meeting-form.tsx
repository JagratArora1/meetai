import { useTRPC } from "@/trpc/client";
import { MeetingGetOne } from "../../types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import z from "zod";
import { meetingsInsertSchema } from "../../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormControl,FormLabel,FormMessage, FormDescription } from "@/components/ui/form";
import { toast } from "sonner";
import { useState } from "react";
import { CommandSelect } from "@/components/command-select";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { NewAgentDialog } from "@/modules/agents/ui/components/new-agent-dialog";
import { useRouter } from "next/navigation";

interface MeetingFormProps {
    onSuccess?: (id?:string) => void;
    onCancel?: () => void;
    initialValues?: MeetingGetOne;
};

export const MeetingForm = ({
    onSuccess,
    onCancel,
    initialValues,
}:MeetingFormProps) => {
    const trpc = useTRPC();
    const queryClient = useQueryClient();
    const router = useRouter();
    const [openNewAgentDialog,setOpenNewAgentDialog]= useState(false);
    const [agentSearch,setAgentSearch] = useState("");
    const agents = useQuery(
        trpc.agents.getMany.queryOptions({
            pageSize:100,
            search:agentSearch,
        })
    )
    const createMeeting = useMutation(
        trpc.meetings.create.mutationOptions({
            onSuccess:async (data) => {
                await queryClient.invalidateQueries(
                    trpc.meetings.getMany.queryOptions({}),
                );
                await queryClient.invalidateQueries(
                    trpc.premium.getFreeUsage.queryOptions(),
                );
                onSuccess?.(data.id);
            },
            onError:(error) => {
                toast.error(error.message);
                if(error.data?.code === "FORBIDDEN"){
                    router.push("/upgrade")
                }
            },
        }),
    );
    const updateMeeting = useMutation(
        trpc.meetings.update.mutationOptions({
            onSuccess:async () => {
                await queryClient.invalidateQueries(
                    trpc.meetings.getMany.queryOptions({}),
                );
                if(initialValues?.id){
                    queryClient.invalidateQueries(
                        trpc.meetings.getOne.queryOptions({id:initialValues.id})
                    )
                }
                onSuccess?.();
            },
            onError:(error) => {
                toast.error(error.message);
            },
        }),
    );
    const form = useForm<z.infer<typeof meetingsInsertSchema>>({
        resolver:zodResolver(meetingsInsertSchema),
        defaultValues:{
            name:initialValues?.name ?? "",
            agentId:initialValues?.agentId ?? "",
        }
    });
    const isEdit = !!initialValues?.id;
    const isPending = createMeeting.isPending || updateMeeting.isPending;
    const onSubmit = (values: z.infer<typeof meetingsInsertSchema>) => {
        if(isEdit){
            updateMeeting.mutate({...values,id:initialValues.id});
        }
        else{
            createMeeting.mutate(values);
        }
    };
    return(
        <>
            <NewAgentDialog open={openNewAgentDialog} onOpenChange={setOpenNewAgentDialog} />
            <Form {...form}>
                <form className="flex flex-col gap-5" onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField name="name" control={form.control} render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Name
                            </FormLabel>
                            <FormControl>
                                <Input {...field} placeholder="e.g. Math consultation" autoComplete="off" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}/>
                    <FormField name="agentId" control={form.control} render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Agent
                            </FormLabel>
                            <FormControl>
                                <CommandSelect
                                    options={(agents.data?.items ?? []).map((agent) => ({
                                        id:agent.id,
                                        value:agent.id,
                                        children: (
                                            <div className="flex min-w-0 items-center gap-x-2">
                                                <GeneratedAvatar seed={agent.name} variant="botttsNeutral" classname="size-6 shrink-0 rounded-md border" />
                                                <span className="truncate">{agent.name}</span>
                                            </div>
                                        )
                                    }))}
                                    onSelect={field.onChange}
                                    onSearch={setAgentSearch}
                                    value={field.value}
                                    placeholder="Select an agent"
                                    className="w-full"
                                />
                            </FormControl>
                            <FormDescription className="flex flex-wrap items-center gap-x-1">
                                Can&apos;t find the agent you need?
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-1 rounded-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    onClick={() => setOpenNewAgentDialog(true)}
                                >
                                    <PlusIcon className="size-3.5" />
                                    Create a new agent
                                </button>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}/>
                    <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                        {onCancel && (
                            <Button variant="outline" disabled={isPending} type="button" onClick={() => onCancel()}>
                                Cancel
                            </Button>
                        )}
                        <Button disabled={isPending} type="submit">
                            {isPending && <Loader2Icon className="animate-spin" />}
                            {isEdit ? "Save changes" : "Create meeting"}
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    )
}