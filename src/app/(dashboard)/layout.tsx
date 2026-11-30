import { cookies } from "next/headers";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { DashboardNavbar } from "@/modules/dashboard/ui/components/dashboard-navbar";
import { DashboardSidebar } from "@/modules/dashboard/ui/components/dashboard-sidebar";

interface Props{
    children: React.ReactNode;
}

const Layout = async ({ children }: Props) => {
    // The sidebar keeps its expanded or collapsed state in this cookie; read it so the first
    // render matches what the user chose last time.
    const cookieStore = await cookies();
    const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";
    return(
        <SidebarProvider defaultOpen={defaultOpen}>
            <DashboardSidebar />
            <SidebarInset className="min-w-0 md:h-[calc(100svh-1rem)] md:overflow-hidden md:border">
                <DashboardNavbar />
                <div className="flex-1 md:min-h-0 md:overflow-y-auto">
                    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 md:py-8 lg:px-8">
                        {children}
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default Layout;
