import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

// 认证页面不应被搜索引擎索引
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center" }}>
      <SignIn />
    </div>
  );
}
