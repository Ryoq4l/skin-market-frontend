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
    'font-bold py-2 px-4 rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-indigo-700 hover:bg-indigo-600 text-white',
    nav: 'text-white hover:text-violet-400 bg-transparent',
    steamLogin: 'bg-indigo-700 hover:bg-indigo-600 text-white',
    buyNow: 'bg-indigo-700 hover:bg-indigo-600 text-white',
    cart: 'bg-zinc-800 hover:bg-zinc-700 text-white',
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