"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface AdUnitProps {
  slot: string;
  format?: "auto" | "rectangle" | "vertical" | "horizontal";
  responsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export default function AdUnit({ 
  slot, 
  format = "auto", 
  responsive = true, 
  style = {}, 
  className = "" 
}: AdUnitProps) {
  const adRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const adsenseId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID;

  useEffect(() => {
    if (!adsenseId || !adRef.current) {
      return;
    }

    // 确保AdSense脚本已加载
    const loadAdsense = () => {
      return new Promise<void>((resolve) => {
        if (window.adsbygoogle) {
          resolve();
          return;
        }

        const script = document.createElement('script');
        script.async = true;
        script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${adsenseId}`;
        script.crossOrigin = "anonymous";
        script.onload = () => resolve();
        script.onerror = () => resolve(); // 即使失败也继续
        document.head.appendChild(script);
      });
    };

    const initializeAd = async () => {
      await loadAdsense();
      
      if (window.adsbygoogle && adRef.current) {
        try {
          // 清理可能存在的旧广告
          const existingAd = adRef.current.querySelector('ins');
          if (existingAd) {
            existingAd.remove();
          }

          // 创建新的广告单元
          const ins = document.createElement('ins');
          ins.className = 'adsbygoogle';
          ins.style.display = 'block';
          ins.setAttribute('data-ad-client', `ca-${adsenseId}`);
          ins.setAttribute('data-ad-slot', slot);
          
          if (format !== 'auto') {
            ins.setAttribute('data-ad-format', format);
          }
          
          if (responsive) {
            ins.setAttribute('data-full-width-responsive', 'true');
          }

          adRef.current.appendChild(ins);

          // 推送广告
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (error) {
          console.warn('AdSense initialization error:', error);
        }
      }
    };

    // 延迟初始化，避免阻塞页面渲染
    const timer = setTimeout(initializeAd, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [pathname, adsenseId, slot, format, responsive]); // 路径变化时重新初始化

  if (!adsenseId || process.env.NODE_ENV !== "production") {
    // 开发环境显示占位符
    return (
      <div 
        className={`bg-gray-200 border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-500 ${className}`}
        style={{ minHeight: '250px', ...style }}
      >
        <span className="text-sm">AdSense Ad Unit ({slot})</span>
      </div>
    );
  }

  return (
    <div 
      ref={adRef}
      className={`ad-unit ${className}`}
      style={style}
      data-ad-slot={slot}
    />
  );
}

// 扩展Window接口以包含adsbygoogle
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

