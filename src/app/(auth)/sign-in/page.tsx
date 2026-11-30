import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Sign in" };

const page = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (!!session) {
        redirect("/sign-in");
    }
    return <SignInView />;
};
export default page;
