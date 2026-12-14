import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary", // primary | outline | ghost | amber | dark
  size = "md", // sm | md | lg
  className = "",
  icon: Icon,
  iconPosition = "left",
  onClick,
  type = "button",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5 shadow-sm",
  };

  const variantStyles = {
    primary:
      "bg-camp-green text-white hover:bg-camp-green-hover shadow-sm hover:shadow-md hover:shadow-camp-green/20 border border-transparent",
    outline:
      "bg-transparent text-camp-green border-2 border-camp-green hover:bg-camp-green hover:text-white",
    ghost:
      "bg-transparent text-camp-forest hover:bg-camp-mint-light/60 hover:text-camp-green",
    amber:
      "bg-camp-amber text-white hover:bg-amber-600 shadow-sm hover:shadow-md hover:shadow-amber-500/20",
    dark:
      "bg-camp-forest text-white hover:bg-camp-dark border border-white/10",
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`;

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedStyles} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
      {...props}
    >
      {content}
    </button>
  );
}
