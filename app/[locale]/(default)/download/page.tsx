import { DownloadBlock } from '@/components/blocks/download';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'download' });

  // 根据语言动态生成 canonical 链接，便于 SEO
  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/download`;
  if (locale !== 'en') {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/download`;
  }

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: {
      canonical: canonicalUrl, // 设置规范链接
    },
  };
}

export default function DownloadPage() {
  return <DownloadBlock />;
} 