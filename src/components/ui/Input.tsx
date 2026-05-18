import type { ReactNode } from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export const Input = ({
  label,
  error,
  icon,
  className,
  ...props
}: InputProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-buildhub-black mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && <div className="absolute left-3 top-2.5">{icon}</div>}
        <input
          className={clsx(
            'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm font-normal focus:outline-none focus:border-buildhub-orange focus:ring-2 focus:ring-buildhub-orange focus:ring-opacity-10 transition-all',
            icon && 'pl-10',
            error && 'border-state-error focus:border-state-error focus:ring-state-error',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-state-error text-sm mt-1">{error}</p>
      )}
    </div>
  );
};
