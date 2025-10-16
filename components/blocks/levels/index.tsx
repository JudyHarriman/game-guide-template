'use client';

import React, { useState } from "react";
import { Level } from "@/types/levels";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";

// Levels 组件 props 类型
interface LevelsProps {
  levels: Level[];
  hasContainer?: boolean; // 是否需要内部容器
  showImages?: boolean; // 是否显示关卡图片
}

// 工具函数：按每10关分组
function groupLevels(levels: Level[], groupSize = 20) {
  const groups: { name: string; levels: Level[] }[] = [];
  if (!levels || levels.length === 0) return groups;
  // 按 level_number 升序排序
  const sorted = [...levels].sort((a, b) => (a.level_number ?? 0) - (b.level_number ?? 0));
  for (let i = 0; i < sorted.length; i += groupSize) {
    const start = sorted[i].level_number ?? 1;
    const end = sorted[Math.min(i + groupSize - 1, sorted.length - 1)].level_number ?? start;
    groups.push({
      name: `${start}-${end}`,
      levels: sorted.slice(i, i + groupSize),
    });
  }
  return groups;
}

// Levels 组件实现
const Levels: React.FC<LevelsProps> = ({ levels, hasContainer = true, showImages = true }) => {
  const t = useTranslations("levels");
  const params = useParams();
  const locale = params.locale as string || "en";
  const groups = groupLevels(levels);
  const [activeGroup, setActiveGroup] = useState(groups[0]?.name || "");

  const content = (
    <>
      <div className="mx-auto flex max-w-screen-md flex-col items-center gap-2 text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 text-foreground">{t("title")}</h2>
        <p className="text-muted-foreground">
          {t("block_description")}
        </p>
      </div>
      
      {groups.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">{t("no_levels")}</div>
      ) : (
        <Tabs value={activeGroup} onValueChange={setActiveGroup}>
          <TabsList className="mb-6 flex flex-wrap justify-center gap-2 h-auto p-1 rounded-xl bg-transparent">
            {groups.map((group) => (
              <TabsTrigger 
                key={group.name} 
                value={group.name}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ring-offset-background border border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 data-[state=inactive]:text-foreground/70 data-[state=inactive]:border-primary/20 hover:bg-primary/10 hover:text-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow"
              >
                {t("level")} {group.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {groups.map((group) => (
            <TabsContent key={group.name} value={group.name}>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {group.levels.map((level) => {
                  const path = level.level_number ? (locale !== 'en' ? `/${locale}/levels/${level.level_number}` : `/levels/${level.level_number}`) : "#";
                  return (
                    <a
                      key={level.uuid || `level-${level.level_number}`}
                      href={path}
                      className="block transition-transform hover:scale-[1.02] cursor-pointer"
                    >
                      <Card className="overflow-hidden hover:shadow-md transition-shadow h-full cursor-pointer">
                        {showImages && (
                          <div className="relative w-full aspect-[16/9] bg-muted">
                            <Image
                              src={level.cover_url || "/imgs/placeholder.png"}
                              alt={level.title || `${t("game_name")} ${t("level")} ${level.level_number}`}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>
                        )}
                        <div className="p-4">
                          <h3 className="text-md font-semibold mb-1 text-foreground">
                            {level.title || `${t("game_name")} ${t("level")} ${level.level_number}`}
                          </h3>
                          <div className="text-xs text-muted-foreground line-clamp-2">
                            {level.description}
                          </div>
                        </div>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
      
      <div className="text-center mt-8">
        <Button asChild>
          <a href={locale !== 'en' ? `/${locale}/levels` : "/levels"}>
            {t("all_levels")}
          </a>
        </Button>
      </div>
    </>
  );

  return (
    <section id="walkthroughs" className="py-16 bg-background text-foreground">
      {hasContainer ? (
        <div className="container">
          {content}
        </div>
      ) : (
        content
      )}
    </section>
  );
};

export default Levels;
// 说明：
// - 支持分组切换，点击分组刷新关卡列表
// - 每个关卡展示配图、序号、副标题
// - 代码注释为中文，便于维护 
// - 优化了在首页展示的样式，添加了容器和标题
// - 添加了国际化支持，使用next-intl获取翻译文本
// - 移除了continue按钮，将点击事件添加到整个卡片上
// - 添加了hasContainer属性控制是否需要内部容器，解决嵌套容器问题
// - 添加了showImages属性控制是否显示关卡图片，默认为true
// - 修改了容器样式，参考其他组件的实现方式，确保不超过主页容器宽度
// - 使用主题定义的样式变量，如text-foreground、bg-muted等
// - 使用Button组件替代自定义按钮样式 