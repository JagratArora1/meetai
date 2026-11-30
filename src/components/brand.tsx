import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
    className?: string;
}

/** The logo on its own. Decorative: pair it with the wordmark or an aria-label on the link. */
export const BrandMark = ({ className }: BrandMarkProps) => {
    return (
        <Image
            src="/logo.svg"
            alt=""
            width={43}
            height={41}
            className={cn("size-8 shrink-0", className)}
        />
    );
};

interface BrandProps {
    href?: string;
    className?: string;
    markClassName?: string;
    wordmarkClassName?: string;
}

/** Logo plus the "Meet.AI" wordmark, linking home. */
export const Brand = ({
    href = "/",
    className,
    markClassName,
    wordmarkClassName,
}: BrandProps) => {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                className,
            )}
        >
            <BrandMark className={markClassName} />
            <span className={cn("text-lg font-semibold tracking-tight", wordmarkClassName)}>
                Meet.AI
            </span>
        </Link>
    );
};
