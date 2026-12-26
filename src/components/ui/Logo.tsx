import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({
  className,
  light = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Velora homepage"
      className={cn(
        "inline-flex flex-col items-center justify-center",
        light ? "text-gold" : "text-burgundy",
        className
      )}
    >
      <svg
        viewBox="0 0 64 48"
        className="mb-1 h-7 w-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M32 32 Q14 18 32 3 Q50 18 32 32Z" />
        <path d="M32 32 Q5 32 7 13 Q24 11 32 32Z" />
        <path d="M32 32 Q59 32 57 13 Q40 11 32 32Z" />
        <path d="M32 32 V43" />
        <path d="M32 40 Q18 34 12 42" />
        <path d="M32 40 Q46 34 52 42" />
      </svg>

      <span className="font-display text-[34px] font-medium leading-none tracking-[0.23em]">
        VELORA
      </span>

      <span className="mt-2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.24em]">
        Bridal &amp; Boutique Studio
      </span>
    </Link>
  );
}