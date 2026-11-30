import type { ReactNode } from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { OctagonAlertIcon } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export const AuthHeader = ({ title, description }: { title: string; description: string }) => {
    return (
        <div className="flex flex-col gap-1.5 text-center lg:text-left">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
};

export const AuthDivider = ({ children }: { children: ReactNode }) => {
    return (
        <div className="relative flex items-center gap-3 text-xs text-muted-foreground uppercase">
            <span className="h-px flex-1 bg-border" />
            <span className="tracking-wide">{children}</span>
            <span className="h-px flex-1 bg-border" />
        </div>
    );
};

export const AuthError = ({ message }: { message: string }) => {
    return (
        <Alert className="border-destructive/30 bg-destructive/10 text-destructive">
            <OctagonAlertIcon className="size-4" />
            <AlertTitle className="line-clamp-none">{message}</AlertTitle>
        </Alert>
    );
};

interface SocialButtonsProps {
    disabled: boolean;
    onSocial: (provider: "github" | "google") => void;
}

export const SocialButtons = ({ disabled, onSocial }: SocialButtonsProps) => {
    return (
        <div className="grid grid-cols-2 gap-3">
            <Button disabled={disabled} onClick={() => onSocial("google")} variant="outline" type="button" className="w-full">
                <FaGoogle aria-hidden />
                Google
            </Button>
            <Button disabled={disabled} onClick={() => onSocial("github")} variant="outline" type="button" className="w-full">
                <FaGithub aria-hidden />
                GitHub
            </Button>
        </div>
    );
};

export const AuthTerms = () => {
    return (
        <p className="text-center text-xs text-balance text-muted-foreground *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-foreground">
            By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </p>
    );
};
