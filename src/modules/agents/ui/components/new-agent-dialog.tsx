import { ResponsiveDialog } from "@/components/responsive-dialog";
import { AgentForm } from "./agent-form";
interface NewAgentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const NewAgentDialog = ({
    open,
    onOpenChange,
}:NewAgentDialogProps) => {
    return (
        <ResponsiveDialog title="New agent" description="Give your agent a name and tell it how to behave in your meetings." open={open} onOpenChange={onOpenChange}>
            <AgentForm 
                onSuccess={()=>onOpenChange(false)}
                onCancel={()=>onOpenChange(false)}
            />
        </ResponsiveDialog>
    )
}