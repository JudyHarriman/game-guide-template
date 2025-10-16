"use client";

import AdUnit from "./ad-unit";

// 横幅广告 (728x90)
export function BannerAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <AdUnit
      slot={slot}
      format="horizontal"
      className={`banner-ad ${className}`}
      style={{ minHeight: '90px' }}
    />
  );
}

// 矩形广告 (300x250)
export function RectangleAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <AdUnit
      slot={slot}
      format="rectangle"
      className={`rectangle-ad ${className}`}
      style={{ minHeight: '250px' }}
    />
  );
}

// 侧边栏广告 (160x600)
export function SidebarAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <AdUnit
      slot={slot}
      format="vertical"
      className={`sidebar-ad ${className}`}
      style={{ minHeight: '600px', width: '160px' }}
    />
  );
}

// 响应式广告
export function ResponsiveAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <AdUnit
      slot={slot}
      format="auto"
      responsive={true}
      className={`responsive-ad ${className}`}
      style={{ minHeight: '200px' }}
    />
  );
}

// 移动端横幅广告 (320x50)
export function MobileBannerAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <div className="block md:hidden">
      <AdUnit
        slot={slot}
        format="horizontal"
        className={`mobile-banner-ad ${className}`}
        style={{ minHeight: '50px' }}
      />
    </div>
  );
}

// 桌面端横幅广告 (728x90)
export function DesktopBannerAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <div className="hidden md:block">
      <AdUnit
        slot={slot}
        format="horizontal"
        className={`desktop-banner-ad ${className}`}
        style={{ minHeight: '90px' }}
      />
    </div>
  );
}

// 文章内嵌广告
export function InArticleAd({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <div className="my-8 flex justify-center">
      <AdUnit
        slot={slot}
        format="rectangle"
        className={`in-article-ad ${className}`}
        style={{ minHeight: '250px' }}
      />
    </div>
  );
}

