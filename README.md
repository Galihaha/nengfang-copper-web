# Nengfang Copper — Company Website (Next.js)

现代化公司官网，替代原 WordPress + Astra 雏形。技术栈：**Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · Lucide icons**。响应式 + 深色模式（默认）。

## 本地运行

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 生产构建
npm run start    # 启动生产服务
```

> 沙箱环境若报 `NODE_OPTIONS --use-system-ca` 错误，构建/启动时加 `NODE_OPTIONS=""` 前缀即可。

## 目录结构

```
src/
  app/
    layout.tsx              # 根布局：字体、SEO metadata、主题 Provider、导航、页脚
    page.tsx                # 首页：组合各业务区块
    globals.css             # Tailwind v4 + 铜色品牌主题变量
  components/
    ui/                     # shadcn 组件（button/card/sheet/...）
    theme-provider.tsx      # next-themes 封装
    theme-toggle.tsx        # 深/浅色切换
    site/
      logo.tsx              # 品牌标识（next/image + 真透明 PNG 渲染）
      navbar.tsx            # 顶部导航 + 移动端汉堡菜单
      footer.tsx            # 深色页脚
      sections/             # 首页各区块（hero/stats/clients/products/...）
  lib/
    content.ts              # 全部真实业务文案（来自 brochure PDF）
    utils.ts                # cn() 工具
```

## 上线部署（Vercel + 阿里云 DNS）

1. 把代码推到 GitHub 仓库。
2. 在 [vercel.com](https://vercel.com) 用 GitHub 账号导入该仓库 → 自动构建。
3. 项目 **Settings → Domains** 填入 `nengfang-copper.com` 和 `www.nengfang-copper.com`，拿到 DNS 目标值（通常根域 A=`76.76.21.21`，www CNAME=`cname.vercel-dns.com`）。
4. 登录阿里云控制台 → 云解析 DNS → `nengfang-copper.com` → 解析设置：
   - 删除原指向 WordPress 主机的 A 记录；
   - 新增 `@` A `76.76.21.21` 与 `www` CNAME `cname.vercel-dns.com`。
5. 等 DNS 传播（几分钟到 1-2 小时），Vercel 自动签发 HTTPS，打开即新站。
6. 旧 WordPress 主机先留作备份，确认新站稳定一周后再停/不续费。

> 计费：先用 Hobby 免费档开发，正式商用前升 Pro（$20/月 ≈ ¥145）。旧站经 `site:nengfang-copper.com` 查询几乎零收录，直接切换无需做 301。

## Logo

`public/logo-full.png`（1920×1920 真·透明 PNG）已就位，被 `Logo` 组件用于导航 / 移动菜单 / 页脚三处。

**处理历史**：原始素材是豆包 AI 出图（带"豆包AI生成"水印 + 实际是 RGB 白底而非透明）。用 `strip_watermark.py`（Pillow HSV 阈值 + ROI 限定）做两道处理：
1. 全图：把低饱和度像素（白底、灰背景）变透明
2. ROI 限定右下角水印区域：放宽规则把"豆包AI生成"黑/灰水印文字一并擦除
3. Alpha 通道高斯模糊做边缘羽化（0.5px 半径），避免锯齿

金属高光通过调高饱和度阈值（`SAT_THRESHOLD=0.18`）保留，未被误擦。如以后拿到新 logo 要复跑，直接调 `strip_watermark.py` 里阈值即可。

## 数据修正提醒

brochure 中导电率两处不一致：第 3 页「≥52 MS/m（97.2% IACS）」与第 5 页「≥52 MS/m（89.6% IACS）」。按 IACS 标准 58 MS/m=100%，**52 MS/m ≈ 90% IACS**，故本项目统一采用 **≥52 MS/m（≈90% IACS）**，原 brochure 也建议一并改正。
