export default function Badge({
  children,
  variant = "mint", // mint | green | amber | red | gray | outline
  size = "md", // sm | md
  className = "",
  icon: Icon,
}) {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-xs font-medium gap-1",
    md: "px-2.5 py-1 text-xs font-semibold gap-1.5",
  };

  const variantStyles = {
    mint: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    green: "bg-camp-green text-white",
    amber: "bg-amber-50 text-amber-800 border border-amber-200/80",
    red: "bg-rose-50 text-rose-700 border border-rose-200/70",
    gray: "bg-gray-100 text-gray-700 border border-gray-200/80",
    outline: "bg-transparent text-gray-700 border border-gray-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full ${
        sizeStyles[size] || sizeStyles.md
      } ${variantStyles[variant] || variantStyles.mint} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
