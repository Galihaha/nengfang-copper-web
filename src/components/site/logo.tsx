"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * 品牌标识组件。使用 Ray 提供的 logo-full.png（1920x1920 透明 PNG）。
 *
 * 历史：早期版本是 RGB 白底 + 带水印，用 mix-blend-mode 兜底。
 *      2026-08-24 用 Pillow HSV 阈值 + ROI 限定去水印/转真透明后，
 *      恢复标准透明 PNG 渲染。
 */
export function Logo({
  size = "md",
  className,
  priority = false,
}: {
  size?: "sm" | "md" | "lg" | "xl" | "xxl" | "hero";
  className?: string;
  /** 仅首屏可见的那一个 logo 需要预加载，避免重复 preload 警告 */
  priority?: boolean;
}) {
  // 裁剪后 1289x1180 ≈ 1.09:1（已去除透明边距）
  const heights = { sm: 28, md: 40, lg: 64, xl: 96, xxl: 144, hero: 220 };
  const h = heights[size];
  const w = Math.round(h * 1.09); // 保持宽高比

  return (
    <span
      className={cn("isolate inline-flex items-center", className)}
      aria-label="XI'AN NENGFANG Electromechanical Equipment Co., Ltd"
    >
      <span className="relative block" style={{ height: h, width: w }}>
        <Image
          src="/logo-full.png"
          alt="XI'AN NENGFANG Electromechanical Equipment Co., Ltd"
          fill
          sizes={`${w}px`}
          className="object-contain"
          priority={priority}
        />
      </span>
    </span>
  );
}
