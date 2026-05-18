import type { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={clsx('bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow', className)}>
      {children}
    </div>
  );
};
