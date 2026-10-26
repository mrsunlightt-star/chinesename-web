import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'outline';
  selected?: boolean;
  activeColor?: string;
  onClick?: (e?: React.SyntheticEvent<HTMLSpanElement>) => void;
  className?: string;
}

/** sRGB 通道转线性光强（WCAG 2.x 相对亮度定义） */
function toLinear(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * 按底色相对亮度挑选对比度更高的文字色。
 *
 * 寓意分类的 activeColor 覆盖黄(#eab308)、绿(#22c55e)、粉、紫等 10 种色相，
 * 统一用白字会让黄/绿底只有 1.9~2.3:1。这里取「白字 vs 深字」中更优的一个。
 */
export function contrastText(background?: string): string | undefined {
  if (!background) return undefined;
  const match = /^#?([0-9a-f]{6})$/i.exec(background.trim());
  if (!match) return undefined;

  const value = parseInt(match[1], 16);
  const luminance =
    0.2126 * toLinear((value >> 16) & 255) +
    0.7152 * toLinear((value >> 8) & 255) +
    0.0722 * toLinear(value & 255);

  const contrastWithWhite = 1.05 / (luminance + 0.05);
  const contrastWithDark = (luminance + 0.05) / 0.05; // 对比 #000 的上界

  return contrastWithWhite >= contrastWithDark ? '#FFFFFF' : '#1A1A1A';
}

export function Badge({ 
  children, 
  variant = 'default',
  selected = false,
  activeColor,
  onClick,
  className = '' 
}: BadgeProps) {
  const baseClass = styles.badge;
  const variantClass = styles[`variant-${variant}`];
  const selectedClass = selected ? styles.activeBadge : '';
  const clickableClass = onClick ? styles.clickable : '';
  
  const customStyle = activeColor
    ? ({
        '--badge-active-color': activeColor,
        '--badge-active-text': contrastText(activeColor),
      } as React.CSSProperties)
    : undefined;
  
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
      style={customStyle}
    >
      {children}
    </span>
  );
}
