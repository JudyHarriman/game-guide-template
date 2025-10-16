'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  MonitorDown, 
  Apple, 
  CheckCircle2, 
  Download, 
  Smartphone, 
  Utensils, 
  Clock,
  Heart,
  Music,
  Sparkles
} from 'lucide-react';
import Image from 'next/image';

const downloadConfig = {
  android: {
    icon: MonitorDown,
    downloadUrl: '#'
  },
  ios: {
    icon: Apple,
    downloadUrl: '#'
  }
};

export function DownloadBlock() {
  const t = useTranslations('download');

  const handleDownload = (platform: 'android' | 'ios') => {
    const url = downloadConfig[platform].downloadUrl;
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="bg-background">
      {/* 英雄区域 */}
      <div className="container mx-auto px-4 pt-12 pb-16 text-center">
        <h1 className="text-5xl font-bold mb-6 bg-clip-text text-primary">
          {t('hero.title')}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          {t('hero.description')}
        </p>
        
        {/* 游戏预览图 */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-white to-blue-50 p-1 dark:from-card dark:to-card/80 dark:border dark:border-border">
            <div className="relative rounded-2xl overflow-hidden aspect-video w-full min-w-0">
              <Image
                src="/imgs/features/pic1.png"
                alt="GameName Game Preview"
                fill
                className="object-cover"
              />
              {/* 全局渐变遮罩，覆盖整个图片区域 */}
              {/* <div className="absolute inset-0 z-5 pointer-events-none bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-2xl" /> */}
            </div>
          </div>
        </div>
      </div>

      {/* 功能特点部分 */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">{t('features.title')}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Utensils className="w-8 h-8 text-primary" />} 
            title={t('features.cards.cooking.title')}
            description={t('features.cards.cooking.description')}
          />
          <FeatureCard 
            icon={<Sparkles className="w-8 h-8 text-primary" />} 
            title={t('features.cards.restaurants.title')}
            description={t('features.cards.restaurants.description')}
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8 text-primary" />} 
            title={t('features.cards.relaxing.title')}
            description={t('features.cards.relaxing.description')}
          />
          <FeatureCard 
            icon={<Heart className="w-8 h-8 text-primary" />} 
            title={t('features.cards.characters.title')}
            description={t('features.cards.characters.description')}
          />
          <FeatureCard 
            icon={<Music className="w-8 h-8 text-primary" />} 
            title={t('features.cards.atmosphere.title')}
            description={t('features.cards.atmosphere.description')}
          />
          <FeatureCard 
            icon={<Smartphone className="w-8 h-8 text-primary" />} 
            title={t('features.cards.mobile.title')}
            description={t('features.cards.mobile.description')}
          />
        </div>
      </div>

      {/* 下载卡片部分 */}
      <div className="container mx-auto px-4 py-16 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t('download_section.title')}</h2>
          <h3 className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('download_section.subtitle')}
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* android 下载卡片 */}
          <Card className="p-8 hover:shadow-lg transition-shadow bg-white">
            <div className="flex items-center mb-6">
              <MonitorDown className="w-10 h-10 mr-4 text-primary" />
              <h2 className="text-2xl font-semibold">
                {t('platforms.android.title')}
              </h2>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.android.feature1')}</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.android.feature2')}</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.android.feature3')}</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-500 mb-6">
              {t('platforms.android.requirements')}
            </p>
            
            <Button 
              size="lg" 
              className="w-full gap-2"
              onClick={() => handleDownload('android')}
            >
              <Download className="w-5 h-5" />
              {t('platforms.android.button')}
            </Button>
          </Card>

          {/* ios 下载卡片 */}
          <Card className="p-8 hover:shadow-lg transition-shadow bg-white">
            <div className="flex items-center mb-6">
              <Apple className="w-10 h-10 mr-4 text-primary" />
              <h2 className="text-2xl font-semibold">
                {t('platforms.ios.title')}
              </h2>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.ios.feature1')}</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.ios.feature2')}</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-1" />
                <p>{t('platforms.ios.feature3')}</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-500 mb-6">
              {t('platforms.ios.requirements')}
            </p>
            
            <Button 
              size="lg" 
              className="w-full gap-2"
              onClick={() => handleDownload('ios')}
            >
              <Download className="w-5 h-5" />
              {t('platforms.ios.button')}
            </Button>
          </Card>
        </div>
      </div>
      
      {/* 游戏统计 */}
      <div className="container mx-auto px-4 py-12 mb-8">
        <div className="bg-primary/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-lg font-medium">{t('stats.downloads')}</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-lg font-medium">{t('stats.countries')}</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-lg font-medium">{t('stats.rating')}</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ 部分 */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t('faq.title')}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('faq.subtitle')}
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6">
              <h3 className="text-xl font-semibold mb-2">{t(`faq.questions.q${i}.question`)}</h3>
              <p className="text-gray-600">{t(`faq.questions.q${i}.answer`)}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-primary/10 rounded-lg mr-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
} 