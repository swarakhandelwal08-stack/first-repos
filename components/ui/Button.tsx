import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-light" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-brown text-cream hover:bg-terracotta-deep hover:-translate-y-0.5",
  outline: "bg-transparent text-brown border border-brown hover:bg-brown hover:text-cream",
  "outline-light": "bg-transparent text-cream border border-cream/70 hover:bg-cream hover:text-brown",
  ghost: "bg-transparent text-brown hover:text-terracotta-deep",
};

const sizes: Record<Size, string> = {
  md: "px-8 py-3.5 text-sm",
  sm: "px-5 py-2.5 text-xs",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`} {...rest}>
      {children}
    </Link>
  );
}
