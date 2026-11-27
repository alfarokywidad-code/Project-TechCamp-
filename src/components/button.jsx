import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({children, to, href, type = 'button', variant = 'primary', size = 'md', className = '', onClick, disabled = false, ...rest
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-blue-800 text-white hover:bg-blue-900 active:bg-blue-950 shadow-sm hover:shadow-md',
    secondary:
      'bg-white text-blue-900 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 shadow-xs',
    outlineLight:
      'bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-xs',
    ghost: 'text-slate-700 hover:text-blue-800 hover:bg-blue-50',
  };

  const sizes = {
    sm: 'px-4 py-2.5 text-sm min-h-[40px]',
    md: 'px-5 py-3 text-sm sm:text-base min-h-[44px]',
    lg: 'px-7 py-3.5 text-base min-h-[48px]',
  };

  const combined = `${baseStyles} ${variants[variant] || variants.primary} ${
    sizes[size] || sizes.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combined}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
