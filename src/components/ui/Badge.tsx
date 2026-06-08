import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'outline';
  selected?: boolean;
  onClick?: () => void;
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
  const selectedClass = selected ? styles.selected : '';
  const clickableClass = onClick ? styles.clickable : '';
  
  return (
    <span 
      className={`${baseClass} ${variantClass} ${selectedClass} ${clickableClass} ${className}`.trim()}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      {children}
    </span>
  );
}
