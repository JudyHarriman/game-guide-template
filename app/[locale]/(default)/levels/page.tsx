import Levels from "@/components/blocks/levels";
import { getLevels } from "@/models/level";
import { getTranslations } from "next-intl/server";
import { unstable_cache } from "next/cache";
import { BannerAd, ResponsiveAd } from "@/components/ads";
import { AD_SLOTS } from "@/components/ads/ad-config";

export const revalidate = 1800; // cache HTML for 30 minutes to reduce worker CPU

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations();

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/levels`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/levels`;
  }

  return {
    title: t("levels.game_walkthrough"),
    description: t("levels.block_description"),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}



export default async function LevelsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations();

  // 获取所有在线关卡，不区分国际化
  const getLevelsCached = unstable_cache(
    async () => getLevels(),
    ["levels:list"],
    { revalidate: 1800 }
  );
  const levels = await getLevelsCached();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold">{t("levels.game_walkthrough")}</h1>
      
      {/* 页面顶部广告 */}
      <div className="my-6">
        <BannerAd slot={AD_SLOTS.LEVELS_TOP_BANNER.slot} className="mx-auto" />
      </div>
      
      <Levels levels={levels} hasContainer={false} />
      
      {/* 页面底部广告 */}
      <div className="my-8">
        <ResponsiveAd slot={AD_SLOTS.LEVELS_BOTTOM_RESPONSIVE.slot} className="mx-auto" />
      </div>
    </div>
  );
}
// 说明：
// - 服务端获取 levels 数据，传递给 Levels 组件
// - 代码注释为中文 
// - 添加 hasContainer={false} 避免双重容器问题
// - 参考 posts 页面实现了规范链接和元数据国际化 
// - 增加缓存