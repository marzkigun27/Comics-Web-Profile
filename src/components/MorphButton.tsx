import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface MorphButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'white' | 'dark' | 'mint' | 'ghost';
  className?: string;
  fullWidthMobile?: boolean;
  type?: 'button' | 'submit';
}

export const MorphButton: React.FC<MorphButtonProps> = ({
  label,
  to,
  href,
  onClick,
  variant = 'white',
  className = '',
  fullWidthMobile = false,
  type = 'button',
}) => {
  const variantClasses: Record<string, string> = {
    white: 'bg-white text-grey-900 px-5 py-2.5 rounded-3xl hover:rounded-xl',
    dark: 'bg-grey-900 text-white px-5 py-2.5 rounded-3xl hover:rounded-xl',
    mint: 'bg-mint text-grey-900 px-5 py-2.5 rounded-3xl hover:rounded-xl',
    ghost: 'bg-transparent text-grey-900 px-2 py-2.5 rounded-3xl',
  };

  const baseClasses = `group inline-flex shrink-0 justify-center items-center relative leading-tight tracking-tightish font-medium overflow-hidden border border-transparent cursor-pointer text-base transition-[border-radius,background-color,color] duration-500 ease-rise ${
    fullWidthMobile ? 'w-full md:w-auto' : 'w-auto'
  } ${variantClasses[variant]} ${className}`;

  const inner = (
    <div className="relative overflow-hidden h-[1.35em]">
      <div className="transition-transform duration-500 ease-rise group-hover:-translate-y-full flex items-center gap-x-2">
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 stroke-[1.9] shrink-0" />
      </div>
      <div className="transition-transform duration-500 ease-rise absolute inset-0 translate-y-full group-hover:translate-y-0 flex items-center gap-x-2">
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 stroke-[1.9] shrink-0" />
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={baseClasses}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={baseClasses}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {inner}
    </button>
  );
};
