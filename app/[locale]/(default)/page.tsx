import Branding from "@/components/blocks/branding";
import CTA from "@/components/blocks/cta";
import FAQ from "@/components/blocks/faq";
import Feature from "@/components/blocks/feature";
import Feature1 from "@/components/blocks/feature1";
import Feature2 from "@/components/blocks/feature2";
import Feature3 from "@/components/blocks/feature3";
import Hero from "@/components/blocks/hero";
import Levels from "@/components/blocks/levels";
import Pricing from "@/components/blocks/pricing";
import Showcase from "@/components/blocks/showcase";
import Stats from "@/components/blocks/stats";
import Testimonial from "@/components/blocks/testimonial";
import { getLandingPage } from "@/services/page";
import { getLevels } from "@/models/level";
import { BannerAd, RectangleAd, ResponsiveAd } from "@/components/ads";
import { AD_SLOTS } from "@/components/ads/ad-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}`;
  }

  return {
    alternates: {
      canonical: canonicalUrl,
    },
  };
}


export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getLandingPage(locale);
  // 获取关卡数据，不区分国际化
  const levels = await getLevels();

  return (
    <>
      {page.hero && <Hero hero={page.hero} />}
      
      {/* 顶部横幅广告 */}
      <div className="container mx-auto px-4 py-4">
        <BannerAd slot={AD_SLOTS.HOME_TOP_BANNER.slot} className="mx-auto" />
      </div>
      
      {/* 添加Levels组件到Hero下方 */}
      <Levels levels={levels} />
      {/* {page.branding && <Branding section={page.branding} />} */}
      {page.introduce && <Feature1 section={page.introduce} />}
      
      {/* 中间广告位 */}
      <div className="container mx-auto px-4 py-8">
        <ResponsiveAd slot={AD_SLOTS.HOME_MIDDLE_RESPONSIVE.slot} className="mx-auto" />
      </div>
      
      {page.benefit && <Feature2 section={page.benefit} />}
      {/* {page.usage && <Feature3 section={page.usage} />}    */}
      {page.feature && <Feature section={page.feature} />}
      {/* {page.showcase && <Showcase section={page.showcase} />} */}
      {page.stats && <Stats section={page.stats} />}
      
      {/* 底部广告位 */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <RectangleAd slot={AD_SLOTS.HOME_BOTTOM_LEFT.slot} />
          <RectangleAd slot={AD_SLOTS.HOME_BOTTOM_RIGHT.slot} className="hidden md:block" />
        </div>
      </div>
      
      {/* {page.pricing && <Pricing pricing={page.pricing} />} */}
      {/* {page.testimonial && <Testimonial section={page.testimonial} />} */}
      {page.cta && <CTA section={page.cta} />}
      {page.faq && <FAQ section={page.faq} />}
    </>
  );
}
