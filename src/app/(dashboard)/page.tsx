import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { HomeView } from "@/modules/home/ui/views/home-view"
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export const metadata: Metadata = { title: "Home" };


const Page = async () => {
  const session = await auth.api.getSession({
    headers:await headers(),
  });
  if(!session) {
    redirect("/sign-in");
  }
  return <HomeView />
}
export default Page;