import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'outline';
  selected?: boolean;
  onClick?: (e?: React.SyntheticEvent<HTMLSpanElement>) => void;
  className?: string;
}

export function Badge({ 
  children, 
  variant = 'default',
  selected = false,
  onClick,
  className = '' 
}: BadgeProps) {
  const baseClass = styles.badge;
  const variantClass = styles[`variant-${variant}`];
  const selectedClass = selected ? styles.activeBadge : '';
  const clickableClass = onClick ? styles.clickable : '';
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };
  
  return (
    <span 
      className={`${baseClass} ${variantClass} ${selectedClass} ${clickableClass} ${className}`.trim()}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick ? selected : undefined}
      onKeyDown={onClick ? handleKeyDown : undefined}
    >
      {children}
    </span>
  );
}
