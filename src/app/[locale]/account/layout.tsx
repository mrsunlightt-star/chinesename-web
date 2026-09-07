import type { Metadata } from 'next';
import AccountShell from './AccountShell';

// 账户中心为私人页面,禁止搜索引擎索引
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
