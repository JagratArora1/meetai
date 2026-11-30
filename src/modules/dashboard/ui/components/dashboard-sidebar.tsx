"use client";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar";
import { BotIcon, HouseIcon, SparklesIcon, VideoIcon, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand";
import { DashboardTrial } from "./dashboard-trial";
import { DashboardUserButton } from "./dashboard-user-button";

interface NavItem {
    icon: LucideIcon;
    label: string;
    href: string;
}

const workspaceSection: NavItem[] = [
    {
        icon: HouseIcon,
        label: "Home",
        href: "/",
    },
    {
        icon: VideoIcon,
        label: "Meetings",
        href: "/meetings",
    },
    {
        icon: BotIcon,
        label: "Agents",
        href: "/agents",
    }
];

const accountSection: NavItem[] = [
    {
        icon: SparklesIcon,
        label: "Upgrade",
        href: "/upgrade",
    }
];

// A section stays active on its detail pages too (/agents/abc keeps "Agents" highlighted).
const isActivePath = (pathname: string, href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const NavMenu = ({ items }: { items: NavItem[] }) => {
    const pathname = usePathname();
    const { isMobile, setOpenMobile } = useSidebar();
    return (
        <SidebarMenu>
            {items.map((item) => {
                const isActive = isActivePath(pathname, item.href);
                return (
                    <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                            asChild
                            isActive={isActive}
                            tooltip={item.label}
                            className="group/nav h-9 gap-3 font-medium text-sidebar-foreground transition-colors hover:text-sidebar-accent-foreground data-[active=true]:bg-background data-[active=true]:text-foreground data-[active=true]:shadow-xs data-[active=true]:ring-1 data-[active=true]:ring-sidebar-border"
                        >
                            <Link
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                onClick={() => {
                                    // The mobile sidebar is a sheet; close it once a page is picked.
                                    if (isMobile) setOpenMobile(false);
                                }}
                            >
                                <item.icon className="text-muted-foreground transition-colors group-hover/nav:text-foreground group-data-[active=true]/nav:text-primary" />
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                );
            })}
        </SidebarMenu>
    );
};

export const DashboardSidebar = () => {
    return(
        <Sidebar variant="inset" collapsible="icon">
            <SidebarHeader className="px-2 pt-3 pb-2">
                <Link
                    href="/"
                    className="flex h-10 items-center gap-2.5 rounded-lg px-1.5 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:px-0"
                >
                    <BrandMark className="size-7" />
                    <span className="truncate text-lg font-semibold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
                        Meet.AI
                    </span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <NavMenu items={workspaceSection} />
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>Account</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <NavMenu items={accountSection} />
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="gap-3">
                <DashboardTrial/>
                <DashboardUserButton />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
