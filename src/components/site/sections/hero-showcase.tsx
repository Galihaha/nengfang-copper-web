"use client";

import Image from "next/image";

import { SHOWCASE } from "@/lib/content";

/**
 * Hero 区产品实物图横向自动左滑轮播。
 *
 * 实现要点：
 * - track 内放两组完全相同的 SHOWCASE，动画位移 -50% 时正好接回起点 → 无缝无限循环
 * - hover 暂停（.nf-marquee:hover），方便访客看清实物细节
 * - 两端用 brand-50 渐变遮罩淡出，避免卡片被硬切
 * - 副本组 aria-hidden，避免读屏软件重复朗读
 */
export function HeroShowcase() {
  return (
    <div className="relative min-w-0">
      <div
        className="relative overflow-hidden"
        role="group"
        aria-label="Real parts produced by Nengfang"
      >
        <div className="nf-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex gap-4 pr-4"
              aria-hidden={copy === 1 ? "true" : undefined}
            >
              {SHOWCASE.map((item, i) => (
                <figure
                  key={`${copy}-${item.src}`}
                  className="group relative h-[288px] w-[230px] shrink-0 overflow-hidden rounded-xl border border-white/70 bg-white shadow-[0_2px_16px_rgba(0,0,0,0.08)] sm:h-[336px] sm:w-[269px] lg:h-[360px] lg:w-[288px]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    priority={copy === 0 && i < 2}
                    sizes="(max-width: 640px) 230px, (max-width: 1024px) 269px, 288px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>

        {/* 两端渐隐：用 mask 让卡片边缘自然淡出，避免硬切 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-brand-50 via-brand-50/40 to-transparent sm:w-14"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-brand-50 via-brand-50/40 to-transparent sm:w-14"
        />
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <span className="inline-block h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-brand" />
        <span>
          Real production parts from our Xi&apos;an plant — stamped, bent and
          plated to your drawing
        </span>
      </p>
    </div>
  );
}
