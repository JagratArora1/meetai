import { ReactNode,useState } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { CommandEmpty,CommandInput,CommandList,CommandResponsiveDialog, CommandItem } from "./ui/command";

interface Props {
    options: Array<{
        id:string;
        value:string;
        children:ReactNode;
    }>;
    onSelect:(value:string) => void;
    onSearch:(value:string) => void;
    value:string;
    placeholder?:string;
    isSearchable?:string;
    className?:string;
}

export const CommandSelect = ({
    options,
    onSelect,
    onSearch,
    value,
    placeholder="Select an option",
    className,
}:Props) => {
    const [open,setOpen] = useState(false);
    const selectedOptions = options.find((option) => option.value === value);
    const handleOpenChange = (open:boolean) => {
        onSearch?.("");
        setOpen(open);
    }
    return(
        <>
            <Button
                onClick={() => setOpen(true)}
                type="button"
                variant="outline"
                aria-haspopup="dialog"
                aria-expanded={open}
                className={cn(
                    "h-9 justify-between gap-2 px-3 font-normal shadow-xs",
                    !selectedOptions && "text-muted-foreground",
                    className,
                )}
            >
                <div className="flex min-w-0 items-center truncate">
                    {selectedOptions?.children ?? placeholder}
                </div>
                <ChevronsUpDownIcon className="text-muted-foreground" />
            </Button>
            <CommandResponsiveDialog
                title={placeholder}
                description="Search and pick an option"
                shouldFilter={!onSearch}
                open={open}
                onOpenChange={handleOpenChange}
            >
                <CommandInput placeholder="Search..." onValueChange={onSearch} />
                <CommandList className="p-1">
                    <CommandEmpty>
                        No options found
                    </CommandEmpty>
                    {options.map((option) => (
                        <CommandItem key={option.id} onSelect={() => {
                            onSelect(option.value)
                            setOpen(false);
                        }}>
                            <div className="flex min-w-0 flex-1 items-center">{option.children}</div>
                            <CheckIcon
                                className={cn(
                                    "ml-auto text-primary",
                                    option.value === value ? "opacity-100" : "opacity-0",
                                )}
                            />
                        </CommandItem>
                    ))}
                </CommandList>
            </CommandResponsiveDialog>
        </>
    )
}
