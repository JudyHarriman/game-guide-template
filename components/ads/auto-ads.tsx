"use client";

import { useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";

export default function AutoAds() {
  const pathname = usePathname();
  const adsenseId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID;
  const isInitialized = useRef(false);
  const refreshTimer = useRef<NodeJS.Timeout | null>(null);

  // 强制刷新自动广告
  const refreshAutoAds = useCallback(() => {
    if (!window.adsbygoogle || !adsenseId) {
      return;
    }

    try {
      // 清除之前的定时器
      if (refreshTimer.current) {
        clearTimeout(refreshTimer.current);
      }

      // 延迟执行刷新，确保页面内容已更新
      refreshTimer.current = setTimeout(() => {
        try {
          // 方法1: 重新推送页面级广告配置
          (window.adsbygoogle = window.adsbygoogle || []).push({
            google_ad_client: `ca-${adsenseId}`,
            enable_page_level_ads: true,
            overlays: { bottom: true }
          });

          // 方法2: 通知 AdSense 页面内容已更改 (关键!)
          if (typeof window !== 'undefined') {
            // 触发页面视图更新
            window.dispatchEvent(new Event('resize'));
            
            // 如果有 gtag，发送页面视图事件
            if (window.gtag) {
              window.gtag('event', 'page_view', {
                page_title: document.title,
                page_location: window.location.href,
                page_path: pathname
              });
            }

            // 强制重新评估页面内容用于自动广告
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          }

          console.log('Auto ads refreshed for:', pathname);
        } catch (error) {
          console.warn('Auto ads refresh error:', error);
        }
      }, 1500); // 增加延迟确保页面完全渲染

    } catch (error) {
      console.warn('Auto ads refresh setup error:', error);
    }
  }, [adsenseId, pathname]);

  // 初始化 AdSense 自动广告脚本
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production" || isInitialized.current) {
      return;
    }

    // 检查脚本是否已存在
    const existingScript = document.querySelector(`script[src*="googlesyndication.com"][src*="${adsenseId}"]`);
    if (existingScript) {
      isInitialized.current = true;
      return;
    }

    // 创建 AdSense 脚本
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${adsenseId}`;
    script.crossOrigin = "anonymous";
    
    script.onload = () => {
      try {
        // 初始化自动广告
        (window.adsbygoogle = window.adsbygoogle || []).push({
          google_ad_client: `ca-${adsenseId}`,
          enable_page_level_ads: true,
          overlays: { bottom: true }
        });
        
        isInitialized.current = true;
        console.log('AdSense auto ads initialized');
      } catch (error) {
        console.warn('Auto ads initialization error:', error);
      }
    };
    
    script.onerror = () => {
      console.warn('Failed to load AdSense script');
    };
    
    document.head.appendChild(script);

    return () => {
      // 清理定时器但保留脚本
      if (refreshTimer.current) {
        clearTimeout(refreshTimer.current);
      }
    };
  }, [adsenseId]);

  // 监听路由变化并刷新广告
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production" || !isInitialized.current) {
      return;
    }

    // 页面切换时刷新自动广告
    const timer = setTimeout(() => {
      refreshAutoAds();
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [pathname, adsenseId, refreshAutoAds]);

  // 监听页面可见性和焦点变化
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production") {
      return;
    }

    const handleVisibilityChange = () => {
      if (!document.hidden && isInitialized.current) {
        setTimeout(refreshAutoAds, 800);
      }
    };

    const handleFocus = () => {
      if (isInitialized.current) {
        setTimeout(refreshAutoAds, 500);
      }
    };

    // 监听滚动事件，在用户滚动时也尝试刷新广告
    let scrollTimer: NodeJS.Timeout | null = null;
    const handleScroll = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (isInitialized.current) {
          refreshAutoAds();
        }
      }, 2000);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, [adsenseId, refreshAutoAds]);

  // 使用 Intersection Observer 检测内容变化
  useEffect(() => {
    if (!adsenseId || process.env.NODE_ENV !== "production" || !isInitialized.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            // 当主要内容区域进入视口时刷新广告
            setTimeout(refreshAutoAds, 1000);
          }
        });
      },
      { 
        threshold: [0.1, 0.5, 0.9],
        rootMargin: '50px'
      }
    );

    // 观察主要内容区域
    const targets = [
      document.querySelector('main'),
      document.querySelector('[role="main"]'),
      document.querySelector('#__next'),
      document.body
    ].filter(Boolean);

    targets.forEach(target => {
      if (target) observer.observe(target);
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname, adsenseId, refreshAutoAds]);

  return null; // 不渲染任何UI
}

// 扩展 Window 接口
declare global {
  interface Window {
    adsbygoogle: any[];
    gtag?: (...args: any[]) => void;
  }
}

