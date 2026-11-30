import Link from "next/link";
import { CompassIcon } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <main className="flex min-h-svh flex-col items-center justify-center gap-10 px-4 py-16">
            <Brand />
            <div className="flex w-full max-w-md flex-col items-center rounded-2xl border bg-card p-8 text-center shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CompassIcon aria-hidden className="size-6" />
                </div>
                <p className="mt-5 font-mono text-xs font-medium tracking-widest text-muted-foreground">404</p>
                <h1 className="mt-1 text-xl font-semibold tracking-tight text-foreground">Page not found</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    The page you are looking for doesn&apos;t exist or has moved.
                </p>
                <Button asChild className="mt-6">
                    <Link href="/">Back to home</Link>
                </Button>
            </div>
        </main>
    );
}
