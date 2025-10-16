"use client";

import { Button } from "@/components/ui/button";
import { Hero as HeroType } from "@/types/blocks/hero";
import Link from "next/link";
import Icon from "@/components/icon";
import { useState } from "react";
import { useRouter as useI18nRouter } from "@/i18n/routing";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Input } from "@/components/ui/input";

export default function Hero({ hero }: { hero: HeroType }) {
  if (hero.disabled) {
    return null;
  }

  const i18nRouter = useI18nRouter();
  const router = useRouter();
  const locale = useLocale();
  const [levelId, setLevelId] = useState("");

  const highlightText = hero.highlight_text;
  let texts = null;
  if (highlightText) {
    texts = hero.title?.split(highlightText, 2);
  }

  const handleSearch = () => {
    if (levelId.trim()) {
      // 使用带有当前语言的路由
      const path = locale !== 'en' ? `/${locale}/levels/${levelId}` : `/levels/${levelId}`;
      router.push(path);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-stretch items-start justify-between gap-10">
          {/* 左侧文本内容 */}
          <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
            {hero.announcement && (
              <a
                href={hero.announcement.url}
                className="inline-flex items-center gap-2 rounded-full bg-background/80 dark:bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5 text-sm shadow-sm transition-colors hover:bg-background dark:hover:bg-card"
              >
                {hero.announcement.label && (
                  <span className="bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                    {hero.announcement.label}
                  </span>
                )}
                <span className="font-medium">{hero.announcement.title}</span>
              </a>
            )}

            {texts && texts.length > 1 ? (
              <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                {texts[0]}
                {/* 渐变色用主题色 */}
                <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent font-extrabold">
                  {highlightText}
                </span>
                <span
                  className="bg-gradient-to-r from-pink-400 via-yellow-400 via-green-400 to-red-400 bg-clip-text text-transparent"
                  // 这里通过 Tailwind 渐变色实现绿色-黄色-紫色-蓝色的渐变
                >
                  {texts[1]}
                </span>
              </h1>
            ) : (
              <h1 className="text-4xl font-bold tracking-tight lg:text-6xl bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
                {hero.title}
              </h1>
            )}
            
            <h3 
              className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 dark:text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: hero.description || "" }}
            ></h3>
            
            {/* 搜索栏 */}
            {hero.search && (
              <div className="flex gap-2 max-w-md">
                <Input
                  type="text"
                  placeholder={hero.search.placeholder}
                  value={levelId}
                  onChange={(e) => setLevelId(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1"
                />
                <Button 
                  onClick={handleSearch}
                  variant="default"
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/80 text-primary-foreground border-0"
                >
                  {hero.search.button}
                  {hero.search.icon && <Icon name={hero.search.icon} className="ml-2" />}
                </Button>
              </div>
            )}

            {hero.tip && (
              <p className="text-s text-muted-foreground">{hero.tip}</p>
            )}
          </div>
          
          {/* 右侧视频 */}
          <div className="lg:w-1/2 relative">
            <div className="h-full rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-background to-muted p-1 dark:from-card dark:to-card/80 dark:border dark:border-border">
              <div className="relative rounded-xl overflow-hidden h-full">
                <video 
                  autoPlay
                  loop
                  muted
                  playsInline
                  src="/gamename.mp4" 
                  className="absolute inset-0 block w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 移动到下方并居中的按钮 */}
        {hero.buttons && (
          <div className="flex flex-wrap gap-4 justify-center mt-20">
            {hero.buttons.map((item, i) => (
              <Link key={i} href={item.url || ""} target={item.target || ""} className="flex">
                <Button
                  variant={item.variant || "default"}
                  size="lg"
                  className={`font-medium shadow-sm ${i === 0 
                    ? 'bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/80 text-primary-foreground border-0' 
                    : 'bg-background text-foreground hover:bg-muted border border-input dark:bg-card dark:border-border dark:text-foreground'}`}
                >
                  {item.title}
                  {item.icon && <Icon name={item.icon} className="ml-2" />}
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}