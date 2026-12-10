import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "doe-button inline-flex items-center justify-center gap-2 whitespace-normal rounded-lg font-body text-base font-semibold ring-offset-background transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-accent text-accent-foreground hover:bg-accent/90",
        primary: "bg-accent text-accent-foreground hover:bg-accent/90",
        dark: "bg-authority text-authority-foreground hover:bg-authority/90",
        destructive: "bg-authority text-authority-foreground hover:bg-authority/90",
        outline: "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        secondary: "border-2 border-primary bg-transparent text-primary",
        ghost: "text-foreground hover:bg-accent-tint",
        link: "text-foreground font-bold hover:text-secondary-text",
      },
      size: {
        default: "min-h-11 px-4 py-2",
        sm: "min-h-11 px-3",
        lg: "h-11 px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const appearance = variant === "outline" || variant === "secondary" ? "secondary" : variant === "dark" || variant === "destructive" ? "dark" : variant === "link" || variant === "ghost" ? "link" : "primary";
    const arrow = <ArrowRight aria-hidden="true" strokeWidth={2} />;
    const content = variant === "link" && asChild && React.isValidElement<{ children?: React.ReactNode }>(children)
      ? React.cloneElement(children, {}, <>{children.props.children}{arrow}</>)
      : <>{children}{variant === "link" && !asChild && arrow}</>;
    return <Comp data-variant={appearance} className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>{asChild && variant !== "link" ? children : content}</Comp>;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
