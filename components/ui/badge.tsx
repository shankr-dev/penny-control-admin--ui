import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none",
    {
        variants: {
            variant: {
                default: "border-transparent bg-primary/10 text-primary",
                secondary:
                    "border-transparent bg-secondary text-secondary-foreground",
                destructive:
                    "border-transparent bg-destructive/10 text-destructive",
                outline: "border border-border text-foreground bg-background",
                // Custom soft variants - more muted, professional look
                success:
                    "bg-emerald-50/80 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
                warning:
                    "bg-amber-50/80 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
                error: "bg-red-50/80 text-red-600 dark:bg-red-500/10 dark:text-red-400",
                info: "bg-blue-50/80 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
                purple: "bg-purple-50/80 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
                gray: "bg-gray-50/80 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };
