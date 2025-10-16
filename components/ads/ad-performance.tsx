"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AdPerformanceMonitor() {
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    // 监控广告加载性能
    const monitorAdPerformance = () => {
      // 等待广告加载完成
      setTimeout(() => {
        const adUnits = document.querySelectorAll('.adsbygoogle');
        
        adUnits.forEach((adUnit, index) => {
          const ins = adUnit as HTMLElement;
          const status = ins.getAttribute('data-adsbygoogle-status');
          const slot = ins.getAttribute('data-ad-slot');
          
          // 检查广告是否成功加载
          if (status === 'done') {
            // 广告加载成功
            console.log(`Ad loaded successfully - Slot: ${slot}, Index: ${index}`);
            
            // 可以在这里发送成功事件到分析工具
            if (typeof gtag !== 'undefined') {
              gtag('event', 'ad_loaded', {
                'ad_slot': slot,
                'page_path': pathname
              });
            }
          } else {
            // 广告加载失败或未加载
            console.warn(`Ad failed to load - Slot: ${slot}, Status: ${status}`);
            
            // 发送失败事件
            if (typeof gtag !== 'undefined') {
              gtag('event', 'ad_failed', {
                'ad_slot': slot,
                'page_path': pathname,
                'error_reason': status || 'unknown'
              });
            }
          }
        });
      }, 3000); // 3秒后检查广告状态
    };

    // 监控广告可见性
    const observeAdVisibility = () => {
      if (!window.IntersectionObserver) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const adElement = entry.target as HTMLElement;
            const slot = adElement.getAttribute('data-ad-slot');
            
            if (entry.isIntersecting) {
              // 广告进入视口
              if (typeof gtag !== 'undefined') {
                gtag('event', 'ad_viewed', {
                  'ad_slot': slot,
                  'page_path': pathname
                });
              }
            }
          });
        },
        {
          threshold: 0.5, // 当广告50%可见时触发
          rootMargin: '0px'
        }
      );

      // 观察所有广告单元
      setTimeout(() => {
        const adUnits = document.querySelectorAll('.adsbygoogle');
        adUnits.forEach((adUnit) => {
          observer.observe(adUnit);
        });
      }, 1000);

      return () => {
        observer.disconnect();
      };
    };

    // 执行监控
    const cleanupPerformance = monitorAdPerformance();
    const cleanupVisibility = observeAdVisibility();

    return () => {
      if (typeof cleanupVisibility === 'function') {
        cleanupVisibility();
      }
    };
  }, [pathname]);

  // 监控广告点击
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    const handleAdClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const adUnit = target.closest('.adsbygoogle') as HTMLElement;
      
      if (adUnit) {
        const slot = adUnit.getAttribute('data-ad-slot');
        
        if (typeof gtag !== 'undefined') {
          gtag('event', 'ad_clicked', {
            'ad_slot': slot,
            'page_path': pathname
          });
        }
        
        console.log(`Ad clicked - Slot: ${slot}`);
      }
    };

    document.addEventListener('click', handleAdClick);

    return () => {
      document.removeEventListener('click', handleAdClick);
    };
  }, [pathname]);

  return null;
}

// 声明全局 gtag 函数
declare global {
  function gtag(...args: any[]): void;
}

