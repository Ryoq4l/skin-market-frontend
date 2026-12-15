import type React from 'react';

type ButtonVariant = 'primary' | 'nav' | 'steamLogin' | 'buyNow' | 'cart';

interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export const Button = ({ text, onClick, variant = 'primary', icon, disabled = false }: ButtonProps) => {
  const baseStyles =
    'font-display font-semibold uppercase tracking-[0.08em] py-2 px-4 rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 text-white',
    nav: 'text-white hover:text-[#E6395D] bg-transparent',
    steamLogin: 'bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 text-white',
    buyNow: 'bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 text-white',
    cart: 'bg-[#2A2A2E] hover:bg-[#4E4E50] text-white',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {text}
    </button>
  );
};