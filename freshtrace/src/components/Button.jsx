import React from 'react';

export default function Button({
  children,
  variant = 'gold',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  onClick,
  href,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4db2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070d] active:scale-[0.98] select-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-6 py-2.5 gap-2',
    lg: 'text-base px-8 py-3.5 gap-2.5 font-semibold',
  };

  const variantStyles = {
    gold: 'bg-gradient-to-r from-[#f3dbb3] via-[#d4b483] to-[#b89562] text-[#05070d] font-semibold shadow-[0_4px_20px_-2px_rgba(212,180,131,0.35)] hover:shadow-[0_6px_28px_0_rgba(212,180,131,0.55)] hover:-translate-y-0.5 border border-[#f3dbb3]/40',
    glass: 'bg-[#0f172a]/60 hover:bg-[#1b233a]/80 text-[#f0f4f8] border border-[#4db2ff]/20 hover:border-[#4db2ff]/45 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)] backdrop-blur-md hover:-translate-y-0.5',
    outline: 'bg-transparent text-[#4db2ff] border border-[#4db2ff]/30 hover:border-[#4db2ff] hover:bg-[#4db2ff]/10',
    subtle: 'bg-transparent text-[#cbd5e1] hover:text-white hover:bg-white/5',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
