import { CheckIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const pricingCardVariants = cva("relative flex h-full flex-col rounded-2xl border bg-card p-6 text-card-foreground sm:p-7",{
    variants:{
        variant:{
            default:"shadow-xs",
            highlighted:"border-primary/40 shadow-lg ring-1 ring-primary/20",
        }
    },
    defaultVariants:{
        variant:"default",
    },
});

interface Props extends VariantProps<typeof pricingCardVariants>{
    badge?:string | null;
    price:number;
    features:string[];
    title:string;
    description?:string | null;
    priceSuffix:string;
    className?:string;
    buttonText:string;
    onClick:() => void;
    isCurrent?:boolean;
}

export const PricingCard = ({
    variant,
    badge,
    price,
    features,
    title,
    description,
    priceSuffix,
    className,
    buttonText,
    onClick,
    isCurrent = false,
}:Props) => {
    const isHighlighted = variant === "highlighted";
    return(
        <div className={cn(pricingCardVariants({variant}),className)}>
            {isHighlighted ? (
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-2xl bg-gradient-to-b from-primary/10 to-transparent"
                />
            ) : null}
            <div className="relative flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
                {isCurrent ? (
                    <Badge variant="outline" className="rounded-full border-primary/30 bg-primary/10 text-primary">
                        Current plan
                    </Badge>
                ) : null}
                {badge ? (
                    <Badge className="rounded-full">
                        {badge}
                    </Badge>
                ) : null}
            </div>
            {description ? (
                <p className="relative mt-2 text-sm text-muted-foreground">
                    {description}
                </p>
            ) : null}
            <div className="relative mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight tabular-nums">
                    {Intl.NumberFormat("en-US",{
                        style:"currency",
                        currency:"USD",
                        minimumFractionDigits:0,
                    }).format(price)}
                </span>
                <span className="text-sm text-muted-foreground">
                    {priceSuffix}
                </span>
            </div>
            <Button className="relative mt-6 w-full" size="lg" variant={isHighlighted ? "default" : "outline"} onClick={onClick}>
                {buttonText}
            </Button>
            <Separator className="my-6" />
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Features</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
                {features?.map((feature,index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <CheckIcon aria-hidden className="size-3" />
                        </span>
                        <span className="text-foreground/90">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
