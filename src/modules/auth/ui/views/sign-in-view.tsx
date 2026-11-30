"use client";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form,FormControl,FormField,FormItem,FormLabel,FormMessage } from "@/components/ui/form";
import { Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthDivider, AuthError, AuthHeader, AuthTerms, SocialButtons } from "../components/auth-parts";

const formSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1, "Password is required"),
})

export const SignInView = () => {
    const router = useRouter();
    const [error,setError] = useState<string | null>(null);
    const [pending,setPending] = useState(false);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit =(data:z.infer<typeof formSchema>) => {
        setError(null);
        setPending(true);
        authClient.signIn.email(
            {
                email:data.email,
                password:data.password,
                callbackURL:"/"
            },
            {
                onSuccess: () => {
                    setPending(false);
                    router.push("/");
                },
                onError: ({error}) => {
                    setPending(false);
                    setError(error.message);
                }
            }
        )
    }
    const onSocial =(provider: "github" | "google") => {
            setError(null);
            setPending(true);
            authClient.signIn.social(
                {
                    provider: provider,
                    callbackURL:"/"
                },
                {
                    onSuccess: () => {
                        setPending(false);
                    },
                    onError: ({error}) => {
                        setPending(false);
                        setError(error.message);
                    }
                }
            )
        }
    return(
        <div className="flex flex-col gap-8">
            <AuthHeader title="Welcome back" description="Sign in to your account to continue." />
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input type="email" autoComplete="email" placeholder="you@example.com" className="h-10" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input type="password" autoComplete="current-password" placeholder="Enter your password" className="h-10" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {!!error && <AuthError message={error} />}
                    <Button disabled={pending} type="submit" size="lg" className="w-full">
                        {pending && <Loader2Icon className="animate-spin" />}
                        Sign in
                    </Button>
                </form>
            </Form>
            <div className="flex flex-col gap-5">
                <AuthDivider>Or continue with</AuthDivider>
                <SocialButtons disabled={pending} onSocial={onSocial} />
            </div>
            <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/sign-up" className="font-medium text-primary underline-offset-4 hover:underline">
                    Sign up
                </Link>
            </p>
            <AuthTerms />
        </div>
    );
};
