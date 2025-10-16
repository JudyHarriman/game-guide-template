import React from "react";
import Image from "next/image";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Home, ChefHat, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ShareBlock from "@/components/blocks/share";
import Empty from "@/components/blocks/empty";
import { findLevelByNumber } from "@/models/level";
import { getTranslations } from "next-intl/server";
import Markdown from "@/components/markdown";
import { unstable_cache } from "next/cache";

export const revalidate = 1800; // cache HTML for 30 minutes to reduce worker CPU

// 生成元数据，支持国际化和规范链接
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const t = await getTranslations();

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/levels/${id}`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/levels/${id}`;
  }

  return {
    title: `${t("levels.game_name")} ${t("levels.level")} ${id}`,
    description: t("levels.block_description"),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}




// 关卡详情页，支持 level_number 作为参数，数据从数据库获取
export default async function LevelDetailPage({ 
  params 
}: { 
  params: Promise<{ locale: string; id: string }> 
}) {
  const { locale, id } = await params;
  const t = await getTranslations();
  const level_number = Number(id);
  
  // 从数据库获取关卡数据，不区分国际化
  const findLevelCached = unstable_cache(
    async (n: number) => findLevelByNumber(n),
    ["levels:detail", String(level_number)],
    { revalidate: 1800 }
  );
  const level = await findLevelCached(level_number);

  // 未找到关卡，显示空页面
  if (!level) {
    return <Empty message={t("levels.level_not_found")} />;
  }

  // 上一关/下一关
  const prevLevel = level.level_number && level.level_number > 1 ? level.level_number - 1 : null;
  const nextLevel = level.level_number ? level.level_number + 1 : null;

  // 工具函数：将 YouTube 视频链接转换为可嵌入的 embed 格式
  function getEmbedUrl(url: string): string {
    // 判断是否为 YouTube 链接
    const youtubeMatch = url.match(
      /(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/
    );
    if (youtubeMatch && youtubeMatch[1]) {
      // 返回嵌入格式链接，不带 autoplay
      return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
    }
    // 不是 YouTube 链接则原样返回
    return url;
  }

  return (
    <div className="container mx-auto py-8">
      {/* 面包屑导航 */}
      <div className="mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={locale !== 'en' ? `/${locale}` : '/'}>
                <Home className="h-4 w-4" />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={locale !== 'en' ? `/${locale}/levels` : '/levels'}>
                {t("levels.title")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t("levels.level")} {level.level_number}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* 新布局：顶部左右结构 - 标题、视频和关卡信息 */}
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-4 md:gap-6 lg:gap-8">
        {/* 左侧：标题和视频教程 */}
        <div className="lg:col-span-6">
          {/* 标题和副标题 */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">{level.title || `${t("levels.game_name")} ${t("levels.level")} ${level.level_number} - ${level.description}`}</h1>
            <h2 className="text-lg text-muted-foreground mt-2">{t("levels.level_subtitle", {
              game_name: t("levels.game_name"),
              level: t("levels.level"),
              level_number: level.level_number || level_number,
              description: level.description || ""
            })}</h2>
            <div className="w-20 h-1 bg-primary mt-4 rounded-full"></div>
          </div>
          
          {/* 视频教程 */}
          <div className="relative w-full rounded-xl overflow-hidden shadow-lg aspect-video mb-6">
            {level.video_url ? (
              // 处理 YouTube 链接为可嵌入格式
              <iframe
                src={getEmbedUrl(level.video_url)}
                title={`${level.title} Tutorial Video`}
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                // 不加 autoplay，防止自动播放
                allowFullScreen
              ></iframe>
            ) : (
              <div className="absolute top-0 left-0 w-full h-full bg-gray-200 flex items-center justify-center">
                <div className="flex flex-col items-center text-gray-500">
                  <Play className="h-16 w-16 mb-2" />
                  <p>{t("levels.video_not_available")}</p>
                </div>
              </div>
            )}
          </div>
          
          {/* 视频下方分享组件 */}
          <div className="mb-8">
            <ShareBlock 
              title={`${t("levels.game_name")} - ${t("levels.level")} ${level.level_number}`}
              className="w-full"
            />
          </div>
          
          
          {/* 关卡内容信息 */}
          {level.content && (
            <Card className="mb-4 md:mb-6 border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <ChefHat className="h-5 w-5 mr-2 text-primary" />
                  {t("levels.step_guide")}
                </h2>
                {level.content && <Markdown content={level.content} />}
              </CardContent>
            </Card>
          )}
        </div>
        
        {/* 右侧：关卡详细信息卡片 - 与左侧视频区域顶部对齐 */}
        <div className="lg:col-span-2 lg:pt-[calc(9rem)]">
          <Card className="border">
            {/* 关卡配图 */}
            <div className="rounded-t-xl overflow-hidden">
              <div className="relative w-full aspect-[16/9] sm:aspect-[16/9] md:aspect-[16/9] lg:aspect-[16/9]">
                <Image
                  src={level.cover_url || "/imgs/placeholder.png"}
                  alt={level.title || "level"}
                  fill
                  className="object-contain bg-gray-100 dark:bg-gray-800"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority
                />
              </div>
            </div>
            <CardContent className="pt-6 space-y-4">
              <h2 className="text-lg font-semibold mb-2">{t("levels.level_info")}</h2>
              <div className="flex flex-col gap-2 text-base">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("levels.level_number")}</span>
                  <span>{level.level_number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("levels.difficulty")}</span>
                  <span>{level.difficulty ? t(`levels.${level.difficulty}`) : "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("levels.time_limit")}</span>
                  <span>{level.time_limit ? `${Math.floor(level.time_limit / 60)}:${(level.time_limit % 60).toString().padStart(2, '0')}` : "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("levels.rewards")}</span>
                  <span>{level.rewards ?? "-"}</span>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* 上一关和下一关按钮 */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              asChild
              disabled={!prevLevel}
              className="w-full flex items-center justify-center gap-2"
            >
              <a href={prevLevel ? (locale !== 'en' ? `/${locale}/levels/${prevLevel}` : `/levels/${prevLevel}`) : "#"}>
                <ChevronLeft className="h-4 w-4" />
                {t("levels.previous_level")} {prevLevel}
              </a>
            </Button>
            <Button
              variant="default"
              asChild
              className="w-full flex items-center justify-center gap-2"
            >
              <a href={nextLevel ? (locale !== 'en' ? `/${locale}/levels/${nextLevel}` : `/levels/${nextLevel}`) : "#"}>
                {t("levels.next_level")} {nextLevel}
                <ChevronRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      
    </div>
  );
} 
