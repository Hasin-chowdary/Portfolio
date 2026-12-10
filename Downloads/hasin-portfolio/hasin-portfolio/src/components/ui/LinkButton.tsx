import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-sky text-ink-950 hover:bg-white shadow-[0_8px_30px_-12px_rgba(143,211,255,0.7)]",
  secondary: "border border-sky/30 bg-ink-850/70 text-white hover:border-sky/70 hover:bg-ink-800",
  ghost: "text-mist hover:text-white hover:bg-white/5",
};

type Props = {
  /** null renders an honest, non-clickable "coming soon" placeholder */
  href: string | null;
  children: ReactNode;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  external?: boolean;
  download?: boolean;
  placeholderLabel?: string;
  className?: string;
};

export function LinkButton({
  href,
  children,
  icon,
  trailingIcon,
  variant = "secondary",
  size = "md",
  external,
  download,
  placeholderLabel = "Link coming soon",
  className = "",
}: Props) {
  const base = `group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ${
    size === "md" ? "h-12 px-6 text-[15px]" : "h-10 px-4 text-sm"
  }`;

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={placeholderLabel}
        className={`${base} cursor-not-allowed border border-dashed border-fog/30 text-fog ${className}`}
      >
        {icon}
        {children}
        <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-fog">soon</span>
      </span>
    );
  }

  const cls = `${base} ${styles[variant]} ${className}`;
  const content = (
    <>
      {icon}
      {children}
      {trailingIcon && (
        <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {trailingIcon}
        </span>
      )}
    </>
  );

  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
