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
    name: z.string().min(1, {message:"Name is required"}),
    email: z.string().email(),
    password: z.string().min(1, {message:"Password is required"}),
    confirmPassword: z.string().min(1, {message:"Confirm Password is required"}),
})
.refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export const SignUpView = () => {
    const router = useRouter();
    const [error,setError] = useState<string | null>(null);
    const [pending,setPending] = useState(false);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name:"",
            email: "",
            password: "",
            confirmPassword:"",
        },
    })

    const onSubmit =(data:z.infer<typeof formSchema>) => {
        setError(null);
        setPending(true);
        authClient.signUp.email(
            {
                name:data.name,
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
            <AuthHeader title="Let's get started" description="Create your account to meet your first AI agent." />
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input type="text" autoComplete="name" placeholder="Enter your name" className="h-10" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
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
                                    <Input type="password" autoComplete="new-password" placeholder="Create a password" className="h-10" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Confirm password</FormLabel>
                                <FormControl>
                                    <Input type="password" autoComplete="new-password" placeholder="Enter your password again" className="h-10" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {!!error && <AuthError message={error} />}
                    <Button disabled={pending} type="submit" size="lg" className="w-full">
                        {pending && <Loader2Icon className="animate-spin" />}
                        Create account
                    </Button>
                </form>
            </Form>
            <div className="flex flex-col gap-5">
                <AuthDivider>Or continue with</AuthDivider>
                <SocialButtons disabled={pending} onSocial={onSocial} />
            </div>
            <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
                    Sign in
                </Link>
            </p>
            <AuthTerms />
        </div>
    );
};
