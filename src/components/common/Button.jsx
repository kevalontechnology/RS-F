import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  type = 'button',
  onClick,
  className = "",
  ...props
}) => {
  const baseClasses = "erp-btn font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeClasses = {
    sm: "px-2.5 py-1 text-2xs",
    md: "px-3 py-1.5 text-xs",
    lg: "px-4 py-2 text-sm"
  }[size] || "px-3 py-1.5 text-xs";

  const variantClasses = {
    primary: "bg-brand-700 hover:bg-brand-800 text-white focus:ring-brand-500 shadow-sm",
    secondary: "bg-slate-700 hover:bg-slate-800 text-white focus:ring-slate-500 shadow-sm",
    success: "bg-emerald-700 hover:bg-emerald-800 text-white focus:ring-emerald-500 shadow-sm",
    danger: "bg-rose-700 hover:bg-rose-800 text-white focus:ring-rose-500 shadow-sm",
    warning: "bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-500 shadow-sm",
    outline: "bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 focus:ring-brand-500 shadow-sm"
  }[variant] || "bg-brand-700 text-white";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : Icon ? (
        <Icon className="w-3.5 h-3.5 shrink-0" />
      ) : null}
      <span>{children}</span>
    </button>
  );
};

export default Button;
