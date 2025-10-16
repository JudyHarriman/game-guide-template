"use client";

import Analytics from "@/components/analytics";
import { CacheKey } from "@/services/constant";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import SignModal from "@/components/sign/modal";
import type { ThemeProviderProps } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { cacheGet } from "@/lib/cache";
import { useAppContext } from "@/contexts/app";
import { useEffect, useState } from "react";
import Ads from "@/components/ads";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const { theme, setTheme } = useAppContext();
  const [isThemeInitialized, setIsThemeInitialized] = useState(false);

  useEffect(() => {
    // 检查是否在浏览器环境中
    if (typeof window === 'undefined') {
      return;
    }

    // 防止重复初始化
    if (isThemeInitialized) {
      return;
    }

    const initializeTheme = () => {
      const themeInCache = cacheGet(CacheKey.Theme);
      console.log("themeInCache", themeInCache);
      
      if (themeInCache && ["dark", "light"].includes(themeInCache)) {
        // 使用缓存的主题
        setTheme(themeInCache);
      } else {
        // 使用环境变量默认主题
        const defaultTheme = process.env.NEXT_PUBLIC_DEFAULT_THEME;
        console.log("defaultTheme", defaultTheme);
        
        if (defaultTheme && ["dark", "light"].includes(defaultTheme)) {
          setTheme(defaultTheme);
        } else {
          // 使用系统偏好主题
          const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
          setTheme(mediaQuery.matches ? "dark" : "light");
        }
      }
      
      setIsThemeInitialized(true);
    };

    // 延迟初始化主题，确保DOM完全加载
    const timer = setTimeout(initializeTheme, 0);
    
    return () => clearTimeout(timer);
  }, [isThemeInitialized, setTheme]);

  useEffect(() => {
    // 监听系统主题变化
    if (typeof window === 'undefined' || !isThemeInitialized) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    
    const handleChange = () => {
      // 只有在没有缓存主题时才跟随系统变化
      const themeInCache = cacheGet(CacheKey.Theme);
      if (!themeInCache) {
        setTheme(mediaQuery.matches ? "dark" : "light");
      }
    };
    
    // 使用现代的 addEventListener 方法
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    } else {
      // 兼容旧版本
      mediaQuery.addListener(handleChange);
      return () => {
        mediaQuery.removeListener(handleChange);
      };
    }
  }, [isThemeInitialized, setTheme]);

  // 在主题未初始化时，不渲染子组件以避免闪烁
  if (!isThemeInitialized) {
    return (
      <NextThemesProvider forcedTheme={theme} {...props}>
        <div className="min-h-screen bg-background" />
      </NextThemesProvider>
    );
  }

  return (
    <NextThemesProvider forcedTheme={theme} {...props}>
      {children}

      <Toaster position="top-center" richColors />
      <SignModal />
      <Analytics />
      <Ads />
    </NextThemesProvider>
  );
}
