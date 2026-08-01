import Link from "next/link";
import "./Button.css";

/**
 * Button — A highly reusable UI component.
 * Supports rendering as a Next.js Link (if `href` is provided) or an HTML button.
 *
 * Props:
 *   - children: React node
 *   - variant: "primary" | "secondary" | "outline"
 *   - size: "sm" | "md" | "lg"
 *   - href: string (renders <Link> if present)
 *   - onClick: function
 *   - className: string (extra styles)
 *   - disabled: boolean
 *   - type: "button" | "submit" | "reset"
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  // Variant mapping
  const variantClass = `btn-variant-${variant}`;

  // Size mapping
  const sizeClass = `btn-size-${size}`;

  // Compose class names
  const combinedClasses = `btn-base ${variantClass} ${sizeClass} ${className}`.trim();

  // If href is provided, render Next.js Link
  if (href && !disabled) {
    return (
      <Link href={href} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  // Otherwise, render HTML button
  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
