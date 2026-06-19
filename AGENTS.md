<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 🚨 安全规则：密钥与部署规范 (Mandatory Security Rules for Credentials & Deployments)

1. **禁止本地密钥上线 (NO LOCAL SECRETS TO PRODUCTION)**: 
   - 绝对禁止使用命令行工具（例如 `wrangler secret put` 或 `wrangler secret bulk`）将本地测试环境（如 `.env.local`）中的 **沙盒（Sandbox）/ 测试（Test）密钥** 覆写到 Cloudflare 生产环境的 Worker / Pages。
   - 所有生产环境的机密（`CLERK_SECRET_KEY`、`PAYPAL_CLIENT_SECRET` 等）必须**仅**通过 Cloudflare Dashboard 控制台配置，或者由 GitHub Actions 在运行部署时通过加密的 GitHub Secrets 自动同步。

2. **防止密钥泄漏到 Git 仓库 (PREVENT SECRETS LEAKING TO GIT)**:
   - 在每次进行 `git commit` 或 `git push` 前，必须检查 `git status` 与 `git diff`，确保 **.env.local、.env 等任何包含纯文本密钥的文件** 绝不会被 add 到暂存区，严格防止泄密到 GitHub。
