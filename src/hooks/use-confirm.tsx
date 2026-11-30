import { JSX,useState } from "react";
import { Button } from "@/components/ui/button";
import { ResponsiveDialog } from "@/components/responsive-dialog";

interface ConfirmOptions {
    /** Label of the confirm button. Defaults to "Confirm". */
    confirmLabel?: string;
    /** Use the destructive button style, for deletes. */
    destructive?: boolean;
}

export const useConfirm = (
    title:string,
    description:string,
    options:ConfirmOptions = {},
): [() => JSX.Element, () => Promise<unknown>] => {
    const { confirmLabel = "Confirm", destructive = false } = options;
    const [promise,setPromise] = useState<{
        resolve:(value:boolean) => void;
    } |null >(null);

    const confirm = () => {
        return new Promise((resolve) => {
            setPromise({resolve});
        });
    };

    const handleClose = () => {
        setPromise(null);
    };

    const handleConfirm = () => {
        promise?.resolve(true);
        handleClose();
    };

    const handleCancel = () => {
        promise?.resolve(false);
        handleClose();
    }

    const ConfirmationDialog = () => (
        <ResponsiveDialog
            open={promise !==null}
            onOpenChange={handleClose}
            title={title}
            description={description}
        >
            <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="w-full sm:w-auto"
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleConfirm}
                    variant={destructive ? "destructive" : "default"}
                    className="w-full sm:w-auto"
                >
                    {confirmLabel}
                </Button>
            </div>
        </ResponsiveDialog>
    );
    return [ConfirmationDialog,confirm];
}
