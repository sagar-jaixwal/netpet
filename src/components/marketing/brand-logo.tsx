import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string | null;
  className?: string;
  /** Use on dark / transparent hero headers so the white logo plate stays readable */
  onDark?: boolean;
  /** Compact mark for dense chrome (admin sidebar, mobile) */
  size?: "sm" | "md" | "lg";
  priority?: boolean;
};

const sizes = {
  sm: { width: 132, height: 88, className: "h-8 w-auto" },
  md: { width: 168, height: 112, className: "h-10 w-auto sm:h-11" },
  lg: { width: 220, height: 147, className: "h-12 w-auto sm:h-14" },
} as const;

export function BrandLogo({
  href = "/",
  className,
  onDark = false,
  size = "md",
  priority = false,
}: BrandLogoProps) {
  const dims = sizes[size];

  const image = (
    <Image
      src="/brand/mainlogo.jpeg"
      alt="Coplok — Turning prospects into customers"
      width={dims.width}
      height={dims.height}
      priority={priority}
      className={cn(dims.className, "object-contain object-left")}
    />
  );

  const shellClass = cn(
    "inline-flex shrink-0 items-center rounded-md",
    onDark && "bg-white px-2 py-1 shadow-sm ring-1 ring-white/40",
    href ? "transition-opacity hover:opacity-90" : null,
    className,
  );

  if (!href) {
    return <span className={shellClass}>{image}</span>;
  }

  return (
    <Link href={href} aria-label="Coplok home" className={shellClass}>
      {image}
    </Link>
  );
}
