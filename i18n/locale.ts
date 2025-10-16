import { Pathnames } from "next-intl/routing";

export const locales = ["en", "zh", "zh-hant", "zh-hk", "zh-tw", "es", "fr", "ar", "pt", "ja", "ru", "de", "ko", "it", "nl", "pl", "hi", "id", "th", "tr", "vi"];

export const localeNames: any = {
  en: "English",
  zh: "简体中文",
  "zh-hant": "繁體中文",
  fr: "Français",
  ja: "日本語",
  de: "Deutsch",
  ko: "한국어",
  es: "Español",
  ar: "العربية",
  pt: "Português",
  ru: "Русский",
  it: "Italiano",
};

export const defaultLocale = "en";

export const localePrefix = "as-needed";

export const localeDetection =
  process.env.NEXT_PUBLIC_LOCALE_DETECTION === "true";

export const pathnames = {
  en: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  zh: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  "zh-hant": {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  "zh-HK": {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  "zh-TW": {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  es: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  fr: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  ar: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  pt: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  ja: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  ru: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  de: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  ko: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  it: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  nl: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  pl: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  hi: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  id: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  th: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  tr: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
  vi: {
    "privacy-policy": "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
} satisfies Pathnames<typeof locales>;
