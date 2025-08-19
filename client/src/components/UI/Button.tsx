import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  className,
}) => {
  const baseStyles =
    'px-2 py-1 rounded transition text-sm font-medium cursor-pointer';

  const variantStyles =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-accent/90'
      : 'border border-transparent hover:border-muted-foreground';

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className || ''}`}
    >
      {label}
    </button>
  );
};

export default Button;
