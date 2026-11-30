"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { PanelLeftCloseIcon, PanelLeftIcon, SearchIcon } from "lucide-react";
import { DashboardCommand } from "./dashboard-commands";
import { useEffect, useState } from "react";

export const DashboardNavbar = () => {
    const { state, toggleSidebar, isMobile} = useSidebar();
    const [commandOpen, setCommandOpen] = useState(false);
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if(e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setCommandOpen((open) => !open);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);
    const isCollapsed = state === "collapsed" || isMobile;
    return(
        <>
            <DashboardCommand open={commandOpen} setOpen={setCommandOpen} />
            <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 sm:px-4">
                <Button
                    className="size-9 text-muted-foreground hover:text-foreground"
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    aria-label={isCollapsed ? "Open sidebar" : "Collapse sidebar"}
                >
                    {isCollapsed ? <PanelLeftIcon className="size-4" /> : <PanelLeftCloseIcon className="size-4" />}
                </Button>
                <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-5" />
                <Button
                    className="h-9 min-w-0 flex-1 justify-start gap-2 rounded-lg bg-muted/50 px-3 font-normal text-muted-foreground shadow-none hover:bg-muted hover:text-foreground sm:max-w-80"
                    variant="outline"
                    onClick={()=> setCommandOpen((open) => !open)}
                >
                    <SearchIcon className="size-4" />
                    <span className="truncate">Search meetings and agents</span>
                    <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-0.5 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
                        <span className="text-xs">&#8984;</span>K
                    </kbd>
                </Button>
                <div className="ml-auto flex items-center gap-1">
                    <ThemeToggle />
                </div>
            </header>
        </>
    )
}
