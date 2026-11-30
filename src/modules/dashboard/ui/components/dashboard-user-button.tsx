import { authClient } from "@/lib/auth-client"
import { DropdownMenu,DropdownMenuContent,DropdownMenuGroup,DropdownMenuItem,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { ChevronsUpDownIcon, CreditCardIcon, LogOutIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
    name: string;
    image?: string | null;
    className?: string;
}

const UserAvatar = ({ name, image, className }: UserAvatarProps) => {
    if (image) {
        return (
            <Avatar className={cn("rounded-lg", className)}>
                <AvatarImage src={image} alt="" />
            </Avatar>
        );
    }
    return <GeneratedAvatar seed={name} variant="initials" classname={cn("rounded-lg", className)} />;
};

export const DashboardUserButton = () => {
    const router = useRouter();
    const { isMobile } = useSidebar();
    const {data,isPending} = authClient.useSession();
    const onLogout = () => {
        authClient.signOut({
            fetchOptions:{
                onSuccess: () => {
                    router.push("/sign-in");
                }
            }
        })
    }
    if(isPending){
        return (
            <div className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:p-0">
                <Skeleton className="size-8 shrink-0 rounded-lg" />
                <div className="flex flex-1 flex-col gap-1.5 group-data-[collapsible=icon]:hidden">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-32" />
                </div>
            </div>
        );
    }
    if(!data?.user){
        return null
    }
    return(
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            aria-label={`Account menu for ${data.user.name}`}
                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        >
                            <UserAvatar name={data.user.name} image={data.user.image} className="size-8" />
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium text-foreground">{data.user.name}</span>
                                <span className="truncate text-xs text-muted-foreground">{data.user.email}</span>
                            </div>
                            <ChevronsUpDownIcon className="ml-auto size-4 text-muted-foreground" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        side={isMobile ? "top" : "right"}
                        sideOffset={8}
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-64 rounded-xl"
                    >
                        <DropdownMenuLabel className="p-0 font-normal">
                            <div className="flex items-center gap-3 px-2 py-2">
                                <UserAvatar name={data.user.name} image={data.user.image} className="size-9" />
                                <div className="grid min-w-0 flex-1 leading-tight">
                                    <span className="truncate text-sm font-medium">{data.user.name}</span>
                                    <span className="truncate text-xs text-muted-foreground">{data.user.email}</span>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem asChild className="cursor-pointer">
                                <Link href="/upgrade">
                                    <SparklesIcon />
                                    Plans
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer" onClick={()=>authClient.customer.portal()}>
                                <CreditCardIcon />
                                Billing
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={onLogout} className="cursor-pointer">
                            <LogOutIcon />
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    )
}
