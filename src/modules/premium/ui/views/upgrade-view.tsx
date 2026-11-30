"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CreditCardIcon, PackageOpenIcon } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { authClient } from "@/lib/auth-client";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MAX_FREE_AGENTS, MAX_FREE_MEETINGS } from "../../constants";
import { PricingCard } from "../components/pricing-card";

export const UpgradeViewLoading = () => {
    return(
        <div role="status" aria-live="polite" className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-56" />
                <Skeleton className="h-4 w-72" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} className="h-96 rounded-2xl" />
                ))}
            </div>
            <span className="sr-only">Loading plans…</span>
        </div>
    )
}

export const UpgradeViewError = () => {
    return(
        <ErrorState
            title="Couldn't load the plans"
            description="Something went wrong while loading the available plans. Please try again."
            onRetry={() => window.location.reload()}
        />
    )
}

export const UpgradeView = () => {
    const trpc = useTRPC();
    const {data: products} = useSuspenseQuery(
        trpc.premium.getProducts.queryOptions()
    )
    const {data: currentSubscription} = useSuspenseQuery(
        trpc.premium.getCurrentSubscription.queryOptions()
    )

    return(
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Plans and billing"
                description={
                    <>
                        You are on the{" "}
                        <span className="font-semibold text-primary">
                            {currentSubscription?.name ?? "Free"}
                        </span>{" "}
                        plan.
                        {!currentSubscription
                            ? ` The free plan includes up to ${MAX_FREE_AGENTS} agents and ${MAX_FREE_MEETINGS} meetings.`
                            : null}
                    </>
                }
                actions={
                    currentSubscription ? (
                        <Button variant="outline" onClick={() => authClient.customer.portal()}>
                            <CreditCardIcon />
                            Manage billing
                        </Button>
                    ) : null
                }
            />
            {products.length === 0 ? (
                <EmptyState
                    icon={PackageOpenIcon}
                    title="No plans available"
                    description="There are no plans to choose from right now. Please check back later."
                />
            ) : (
                <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {products.map((product) => {
                        const isCurrentProduct = currentSubscription?.id === product.id;
                        const isPremium = !!currentSubscription;
                        let buttonText = "Upgrade";
                        let onClick = () => authClient.checkout({products:[product.id]})
                        if(isCurrentProduct){
                            buttonText = "Manage";
                            onClick = () => authClient.customer.portal();
                        } else if (isPremium){
                            buttonText = "Change Plan";
                            onClick = () => authClient.customer.portal();
                        }
                        const badge = product.metadata.badge;
                        return (
                            <PricingCard
                                key={product.id}
                                buttonText={buttonText}
                                onClick={onClick}
                                isCurrent={isCurrentProduct}
                                badge={typeof badge === "string" ? badge : null}
                                variant={
                                    product.metadata.variant === "highlighted"
                                        ? "highlighted"
                                        : "default"
                                }
                                title={product.name}
                                price={
                                    product.prices[0].amount_type === "fixed"
                                        ? product.prices[0].price_amount / 100
                                        : 0
                                }
                                description={product.description}
                                priceSuffix={`/${
                                    // The billing interval lives on the product; only legacy prices still carry it.
                                    product.recurring_interval ??
                                    ("recurring_interval" in product.prices[0]
                                        ? product.prices[0].recurring_interval
                                        : "")
                                }`}
                                features={product.benefits.map(
                                    (benefit) => benefit.description
                                )}
                            />
                        )
                    })}
                </div>
            )}
        </div>
    )
}
