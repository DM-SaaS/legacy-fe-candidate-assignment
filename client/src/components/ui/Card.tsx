import React from 'react';
import { cn } from '../../utils/cn';

type AllowedElements = 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: AllowedElements; // restrict to safe block-level HTML elements
  padding?: boolean; // if true applies default padding
}

const base = 'rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-card';

export const Card: React.FC<CardProps> = ({
  as: Component = 'div',
  className,
  padding = false,
  children,
  ...rest
}) => {
  return (
    <Component className={cn(base, padding && 'p-6', className)} {...rest}>
      {children}
    </Component>
  );
};

export default Card;
