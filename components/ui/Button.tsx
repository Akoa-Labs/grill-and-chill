import Link from "next/link";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  size?: "sm" | "md" | "lg";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-ember-500 text-white hover:bg-ember-600 shadow-sm hover:shadow-md",
  outline:
    "border-2 border-ember-500 text-ember-500 hover:bg-ember-500 hover:text-white",
  ghost:
    "text-charcoal-900 hover:text-ember-500 underline-offset-4 hover:underline",
};

const sizeStyles = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
  size = "md",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-medium tracking-wide rounded-full transition-all duration-200 cursor-pointer";
  const styles = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
