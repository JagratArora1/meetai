import { useTRPC } from "@/trpc/client";
import { AgentGetOne } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import z from "zod";
import { AGENT_INSTRUCTIONS_MAX_LENGTH, agentsInsertSchema } from "../../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Form,FormField,FormItem,FormControl,FormDescription,FormLabel,FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface AgentFormProps {
    onSuccess?: () => void;
    onCancel?: () => void;
    initialValues?: AgentGetOne;
};

export const AgentForm = ({
    onSuccess,
    onCancel,
    initialValues,
}:AgentFormProps) => {
    const trpc = useTRPC();
    const router = useRouter();
    const queryClient = useQueryClient();
    const createAgent = useMutation(
        trpc.agents.create.mutationOptions({
            onSuccess:async () => {
                await queryClient.invalidateQueries(
                    trpc.agents.getMany.queryOptions({}),
                );
                await queryClient.invalidateQueries(
                    trpc.premium.getFreeUsage.queryOptions(),
                );
                onSuccess?.();
            },
            onError:(error) => {
                toast.error(error.message);
                if(error.data?.code === "FORBIDDEN"){
                    router.push("/upgrade")
                }
            },
        }),
    );
    const updateAgent = useMutation(
        trpc.agents.update.mutationOptions({
            onSuccess:async () => {
                await queryClient.invalidateQueries(
                    trpc.agents.getMany.queryOptions({}),
                );
                if(initialValues?.id){
                    queryClient.invalidateQueries(
                        trpc.agents.getOne.queryOptions({id:initialValues.id})
                    )
                }
                onSuccess?.();
            },
            onError:(error) => {
                toast.error(error.message);
            },
        }),
    );
    const form = useForm<z.infer<typeof agentsInsertSchema>>({
        resolver:zodResolver(agentsInsertSchema),
        defaultValues:{
            name:initialValues?.name ?? "",
            instructions:initialValues?.instructions ?? "",
        }
    });
    const isEdit = !!initialValues?.id;
    const isPending = createAgent.isPending || updateAgent.isPending;
    const onSubmit = (values: z.infer<typeof agentsInsertSchema>) => {
        if(isEdit){
            updateAgent.mutate({...values,id:initialValues.id});
        }
        else{
            createAgent.mutate(values);
        }
    };
    const name = form.watch("name");
    const instructionsLength = form.watch("instructions").length;
    return(
        <Form {...form}>
            <form className="flex flex-col gap-5" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="flex items-center gap-4 rounded-xl border bg-muted/40 p-3">
                    <GeneratedAvatar seed={name} variant="botttsNeutral" classname="size-14 rounded-xl border bg-background" />
                    <div className="min-w-0 text-sm">
                        <p className="truncate font-medium text-foreground">{name || "Your new agent"}</p>
                        <p className="text-muted-foreground">The avatar is generated from the name.</p>
                    </div>
                </div>
                <FormField name="name" control={form.control} render={({field}) => (
                    <FormItem>
                        <FormLabel>
                            Name
                        </FormLabel>
                        <FormControl>
                            <Input {...field} placeholder="e.g. Math Tutor" autoComplete="off" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField name="instructions" control={form.control} render={({field}) => (
                    <FormItem>
                        <FormLabel>
                            Instructions
                        </FormLabel>
                        <FormControl>
                            <Textarea
                                {...field}
                                rows={5}
                                className="max-h-64 min-h-28 resize-y"
                                placeholder="You are a helpful math assistant that can answer questions and help with assignments."
                            />
                        </FormControl>
                        <div className="flex items-start justify-between gap-4">
                            <FormDescription>
                                Describe the agent&apos;s role, tone and what it should focus on.
                            </FormDescription>
                            <span
                                className={cn(
                                    "shrink-0 text-xs text-muted-foreground tabular-nums",
                                    instructionsLength > AGENT_INSTRUCTIONS_MAX_LENGTH && "text-destructive",
                                )}
                            >
                                {instructionsLength}/{AGENT_INSTRUCTIONS_MAX_LENGTH}
                            </span>
                        </div>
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
                        {isEdit ? "Save changes" : "Create agent"}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
