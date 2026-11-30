import { useState } from "react";
import Link from "next/link";
import { BotIcon, CameraOffIcon, Loader2Icon, LogInIcon, MicIcon } from "lucide-react";
import { DefaultVideoPlaceholder,StreamVideoParticipant,ToggleAudioPreviewButton,ToggleVideoPreviewButton,useCallStateHooks,VideoPreview } from "@stream-io/video-react-sdk";
import { authClient } from "@/lib/auth-client";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { generateAvatarUri } from "@/lib/avatar";
import "@stream-io/video-react-sdk/dist/css/styles.css";

interface Props{
    onJoin: () => Promise<void> | void;
    meetingName: string;
}

const DisabledVideoPreview = () => {
    const {data} = authClient.useSession();
    return(
        <DefaultVideoPlaceholder
            participant={
                {
                    name:data?.user.name ?? "",
                    image:
                        data?.user.image ??
                        generateAvatarUri({
                            seed:data?.user.name ?? "",
                            variant:"initials"
                        }),
                } as StreamVideoParticipant
            }
        />
    )
}

const AllowBrowserPermissions = () => {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex size-11 items-center justify-center rounded-full bg-muted text-foreground">
                <CameraOffIcon aria-hidden className="size-5" />
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">
                Please grant your browser a permission to access your camera and microphone.
            </p>
        </div>
    )
}

export const CallLobby = ({onJoin, meetingName}:Props) => {
    const {useCameraState,useMicrophoneState} = useCallStateHooks();
    const {hasBrowserPermission:hasMicPermission} = useMicrophoneState();
    const {hasBrowserPermission:hasCameraPermission} = useCameraState();
    const hasBrowserMediaPermission = hasCameraPermission && hasMicPermission;
    const [isJoining, setIsJoining] = useState(false);
    const handleJoin = async () => {
        setIsJoining(true);
        try {
            await onJoin();
        } finally {
            setIsJoining(false);
        }
    };
    return(
        <div className="call-backdrop flex min-h-svh flex-col">
            <header className="flex h-16 shrink-0 items-center px-4 sm:px-6">
                <Brand markClassName="size-7" wordmarkClassName="text-base" />
            </header>
            <main className="flex flex-1 items-center justify-center px-4 pb-10 sm:px-6">
                <div className="grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
                    <div className="overflow-hidden rounded-2xl border bg-card shadow-lg">
                        <VideoPreview
                            DisabledVideoPreview={
                                hasBrowserMediaPermission
                                    ?DisabledVideoPreview
                                    :AllowBrowserPermissions
                            }
                        />
                        <div className="flex items-center justify-between gap-3 border-t bg-card px-4 py-3">
                            <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MicIcon aria-hidden className="size-4" />
                                Check your camera and mic
                            </p>
                            <div className="flex items-center gap-2">
                                <ToggleAudioPreviewButton/>
                                <ToggleVideoPreviewButton/>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-6 text-center lg:text-left">
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-primary">Ready to join?</p>
                            <h1 className="text-3xl font-semibold tracking-tight text-foreground break-words">
                                {meetingName}
                            </h1>
                            <p className="text-muted-foreground">
                                Set up your call before joining. Your AI agent joins the call once it starts.
                            </p>
                        </div>
                        <div className="flex items-start gap-3 rounded-xl border bg-card/60 p-4 text-left text-sm">
                            <BotIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                            <p className="text-muted-foreground">
                                When you leave, the call ends for everyone and the summary, transcript and recording are prepared.
                            </p>
                        </div>
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-center lg:justify-start">
                            <Button asChild variant="outline" size="lg">
                                <Link href="/meetings">
                                    Cancel
                                </Link>
                            </Button>
                            <Button size="lg" onClick={handleJoin} disabled={isJoining}>
                                {isJoining ? <Loader2Icon className="animate-spin" /> : <LogInIcon/>}
                                {isJoining ? "Joining…" : "Join call"}
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
