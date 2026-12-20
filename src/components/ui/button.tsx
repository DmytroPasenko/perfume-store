import type { ReactNode, ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/icon";

// Types
type ButtonVariant = "primary" | "gold" | "outline" | "ghost";

type ButtonSize = "md" | "lg";

interface ButtonProps extends ComponentProps<"button"> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  trail?: IconName;
}

// Styling
const buttonVariants = {
  primary: cn(
    "bg-brand text-fg-on-brand enabled:hover:bg-brand-hover disabled:bg-muted disabled:text-fg-muted",
  ),
  gold: cn(
    "bg-highlight text-fg-on-brand enabled:hover:bg-highlight-hover disabled:bg-muted disabled:text-fg-muted",
  ),
  outline: cn(
    "text-fg inset-ring inset-ring-brand enabled:hover:bg-subtle disabled:text-fg-muted disabled:inset-ring-line-strong",
  ),
  ghost: cn("text-fg enabled:hover:bg-subtle disabled:text-fg-muted"),
};

// Styling: Measurements
const buttonSizes = {
  md: cn("px-6 py-3"),
  lg: cn("px-9 py-4.5"),
};

export const Button = ({
  label,
  variant = "primary",
  size = "md",
  trail,
  className,
  ...props
}: ButtonProps): ReactNode => {
  const buttonVariant = buttonVariants[variant];
  const buttonSize = buttonSizes[size];

  return (
    <button
      type="button"
      {...props}
      className={cn(
        buttonVariant,
        buttonSize,
        "group inline-flex cursor-pointer items-center gap-2 rounded-xs transition disabled:cursor-not-allowed",
        className,
      )}
    >
      <span className="font-sans text-button uppercase">{label}</span>

      {trail && (
        <Icon
          name={trail}
          className="size-4.5 group-disabled:text-icon-disabled"
        />
      )}
    </button>
  );
};
