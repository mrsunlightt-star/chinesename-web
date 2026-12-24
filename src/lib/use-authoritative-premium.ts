'use client';

import { useEffect, useState } from 'react';

interface Params {
  isLoaded: boolean;
  userId: string | undefined;
  /** Clerk Public Metadata 的 isPremium 标记（不一定未过期） */
  metadataPremium: boolean;
  /** Clerk Public Metadata 的 premiumUntil（秒）；undefined/null 表示永久 */
  metadataUntil: number | null | undefined;
  /** 支付成功后递增，强制重新向 D1 确认一次 */
  refreshKey?: number;
}

interface ServerStatus {
  userId: string;
  premium: boolean;
  premiumUntil: number | null;
}

/**
 * Clerk Public Metadata 只是缓存，D1 才是会员的权威记录。
 *
 * 当 metadata 说“不是会员”或已过期时，向 /api/premium/status 确认一次；
 * 命中 D1 会员则立即把页面切到会员态（服务端会顺手补写 metadata）。
 * 用于 capture 的 metadata 同步失败、或页面加载了旧 publicMetadata 的场景。
 */
export function useAuthoritativePremium({
  isLoaded,
  userId,
  metadataPremium,
  metadataUntil,
  refreshKey,
}: Params) {
  // 把 userId 一起存进状态：切换账号时旧用户的结论不会泄漏给新用户，
  // 也不需要额外一个同步 setState 的 reset effect。
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);

  useEffect(() => {
    if (!isLoaded || !userId) return;

    // metadata 自己显示“有效会员”时不用回查；过期/缺失才需要问 D1。
    // Date.now() 放在 effect 里，避免在 render 期调用导致不纯。
    const nowSec = Math.floor(Date.now() / 1000);
    const metadataActive =
      metadataPremium &&
      (metadataUntil === null || metadataUntil === undefined || nowSec < metadataUntil);
    if (metadataActive) return;

    let cancelled = false;

    // refreshKey 只用于让 effect 重新跑；带上它避免 lint 认为依赖未使用。
    fetch(`/api/premium/status?r=${refreshKey ?? 0}`, { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { isPremium?: boolean; premiumUntil?: number | null } | null) => {
        if (cancelled) return;
        setServerStatus({
          userId,
          premium: Boolean(data?.isPremium),
          premiumUntil: typeof data?.premiumUntil === 'number' ? data.premiumUntil : null,
        });
      })
      .catch(() => {
        // 确认失败时视为非会员（与 metadata 缓存结论一致），但不能一直卡在加载态
        if (!cancelled) {
          setServerStatus({ userId, premium: false, premiumUntil: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isLoaded, userId, metadataPremium, metadataUntil, refreshKey]);

  const serverPremium = Boolean(userId && serverStatus?.userId === userId && serverStatus.premium);
  const serverPremiumUntil =
    serverPremium && typeof serverStatus?.premiumUntil === 'number'
      ? serverStatus.premiumUntil
      : null;
  const serverChecked = Boolean(userId && serverStatus?.userId === userId);

  return { serverPremium, serverPremiumUntil, serverChecked };
}
