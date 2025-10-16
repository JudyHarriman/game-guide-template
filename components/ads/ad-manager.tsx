"use client";

import { useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import AutoAds from "./auto-ads";
import AdPerformanceMonitor from "./ad-performance";

export default function AdManager() {
  const pathname = usePathname();
  const adsenseId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID;
  const lastPathname = useRef<string>("");

  // 手动广告刷新（用于已配置的广告位）
  const refreshManualAds = useCallback(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production") {
      return;
    }

    try {
      // 获取页面上所有手动配置的广告单元
      const adUnits = document.querySelectorAll('.adsbygoogle');
      
      if (adUnits.length === 0) {
        return;
      }

      // 延迟刷新手动广告，避免与自动广告冲突
      setTimeout(() => {
        if (window.adsbygoogle) {
          adUnits.forEach((adUnit) => {
            const ins = adUnit as HTMLElement;
            // 只刷新有 data-ad-slot 属性的手动广告
            if (ins.getAttribute('data-ad-slot') && ins.getAttribute('data-adsbygoogle-status') !== 'done') {
              try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
              } catch (error) {
                console.warn('Manual ad refresh error:', error);
              }
            }
          });
        }
      }, 800); // 在自动广告刷新后执行

    } catch (error) {
      console.warn('Manual ads refresh error:', error);
    }
  }, [adsenseId]);

  // 监听路由变化
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production") {
      return;
    }

    // 检查是否真的发生了路由变化
    if (lastPathname.current !== pathname) {
      console.log('Route changed from', lastPathname.current, 'to', pathname);
      lastPathname.current = pathname;

      // 刷新手动配置的广告位
      const timer = setTimeout(() => {
        refreshManualAds();
      }, 2000); // 在自动广告处理完后再处理手动广告

      return () => {
        clearTimeout(timer);
      };
    }
  }, [pathname, adsenseId, refreshManualAds]);

  // 监听页面可见性变化
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production") {
      return;
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // 页面重新可见时，延迟刷新手动广告
        setTimeout(refreshManualAds, 1500);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [adsenseId, refreshManualAds]);

  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      {/* 自动广告组件 - 处理 AdSense 自动广告 */}
      <AutoAds />
      
      {/* 广告性能监控 */}
      <AdPerformanceMonitor />
    </>
  );
}

