"use client";

import { useState } from 'react';

/**
 * 防收割邮箱组件：邮箱 @ 前的 local part 以字符码数组传入，
 * 服务端 HTML 与打包后的源码中都不出现明文地址，
 * 点击按钮后才在浏览器端解码显示，并渲染为 mailto 链接（点击可唤起邮件客户端）。
 */
export default function ProtectedEmail({
  local,
  domain = 'getyourchinesename.com',
  buttonLabel,
  className,
  strong = false,
}: {
  /** 邮箱 @ 前部分的字符码数组（如 "support" → [115,117,112,112,111,114,116]） */
  local: number[];
  domain?: string;
  /** 按钮文案（如 Contact Us / 点击显示邮箱） */
  buttonLabel: string;
  /** 透传给按钮与邮箱链接的样式类（如 Footer 的 .link） */
  className?: string;
  /** privacy 页正文场景：沿用原 <strong> 加粗视觉 */
  strong?: boolean;
}) {
  const [revealed, setRevealed] = useState(false);

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className={className}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          margin: 0,
          font: 'inherit',
          color: 'inherit',
          cursor: 'pointer',
          textAlign: 'left',
          fontWeight: strong ? 'var(--weight-strong)' : undefined,
        }}
      >
        {buttonLabel}
      </button>
    );
  }

  const address = `${local.map((c) => String.fromCharCode(c)).join('')}@${domain}`;
  const link = (
    <a
      href={`mailto:${address}`}
      className={className}
      style={{
        color: 'inherit',
        fontWeight: strong ? 'var(--weight-strong)' : undefined,
      }}
    >
      {address}
    </a>
  );
  return strong ? <strong>{link}</strong> : link;
}

/** "support" 的字符码，避免各调用处重复写字面量 */
export const EMAIL_LOCAL_SUPPORT = [115, 117, 112, 112, 111, 114, 116];
/** "privacy" 的字符码 */
export const EMAIL_LOCAL_PRIVACY = [112, 114, 105, 118, 97, 99, 121];
