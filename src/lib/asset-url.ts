/**
 * R2 静态资产地址工具。
 *
 * 生产环境通过构建时注入 NEXT_PUBLIC_ASSET_BASE_URL（见 deploy.yml），
 * 图片由 R2 自定义域名 img.getyourchinesename.com 直连分发；
 * 本地开发不设该变量时返回相对路径，走 public/ 下的本地副本。
 * 出现故障时移除该变量重新构建部署即可回退到 Worker Assets 分发。
 */
export const ASSET_BASE = process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? '';

export function assetUrl(path: string): string {
  return `${ASSET_BASE}${path}`;
}
