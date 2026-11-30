import { BotIcon, FileTextIcon, SparklesIcon, VideoIcon } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";

interface Props{
    children: React.ReactNode;
};

// What the product does, in its own words: no customers, numbers or quotes.
const features = [
    {
        icon: BotIcon,
        title: "Your own AI agents",
        description: "Give each agent a name and instructions, from tutor to interviewer.",
    },
    {
        icon: VideoIcon,
        title: "Real video calls",
        description: "Start a meeting and talk with your agent, live.",
    },
    {
        icon: FileTextIcon,
        title: "Summary, transcript and recording",
        description: "Everything from the call is ready to read and replay after it ends.",
    },
    {
        icon: SparklesIcon,
        title: "Ask AI about any meeting",
        description: "Ask questions and get answers based on the meeting summary.",
    },
];

const Layout = ({ children }: Props) => {
    return (
        <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <aside className="dark brand-panel relative hidden overflow-hidden text-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
                <div aria-hidden className="brand-grid pointer-events-none absolute inset-0" />
                <Brand className="relative w-fit" />
                <div className="relative max-w-md">
                    <p className="text-3xl font-semibold tracking-tight text-balance">
                        Meetings with AI agents that listen, talk and take notes.
                    </p>
                    <ul className="mt-10 flex flex-col gap-6">
                        {features.map((feature) => (
                            <li key={feature.title} className="flex gap-4">
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/10 ring-1 ring-foreground/15">
                                    <feature.icon aria-hidden className="size-4 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">{feature.title}</p>
                                    <p className="mt-0.5 text-sm text-muted-foreground">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="relative text-xs text-muted-foreground">Your personal meeting assistant.</p>
            </aside>
            <main className="relative flex flex-col items-center justify-center px-4 py-16 sm:px-6">
                <div className="absolute top-4 right-4">
                    <ThemeToggle />
                </div>
                <Brand className="mb-10 lg:hidden" />
                <div className="w-full max-w-sm motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
                    {children}
                </div>
            </main>
        </div>
    )
}
export default Layout;
