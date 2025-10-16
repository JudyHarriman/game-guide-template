// 广告位配置
export interface AdSlotConfig {
  id: string;
  slot: string;
  name: string;
  format: "auto" | "rectangle" | "vertical" | "horizontal";
  responsive: boolean;
  priority: number; // 优先级，数字越小优先级越高
}

// 广告位配置表
export const AD_SLOTS: Record<string, AdSlotConfig> = {
  // 主页广告位
  HOME_TOP_BANNER: {
    id: "home_top_banner",
    slot: "1234567890", // 请替换为实际的AdSense广告位ID
    name: "主页顶部横幅",
    format: "horizontal",
    responsive: true,
    priority: 1
  },
  HOME_MIDDLE_RESPONSIVE: {
    id: "home_middle_responsive",
    slot: "2345678901",
    name: "主页中部响应式",
    format: "auto",
    responsive: true,
    priority: 2
  },
  HOME_BOTTOM_LEFT: {
    id: "home_bottom_left",
    slot: "3456789012",
    name: "主页底部左侧",
    format: "rectangle",
    responsive: true,
    priority: 3
  },
  HOME_BOTTOM_RIGHT: {
    id: "home_bottom_right",
    slot: "4567890123",
    name: "主页底部右侧",
    format: "rectangle",
    responsive: true,
    priority: 4
  },

  // 关卡页面广告位
  LEVELS_TOP_BANNER: {
    id: "levels_top_banner",
    slot: "5678901234",
    name: "关卡页顶部横幅",
    format: "horizontal",
    responsive: true,
    priority: 1
  },
  LEVELS_BOTTOM_RESPONSIVE: {
    id: "levels_bottom_responsive",
    slot: "6789012345",
    name: "关卡页底部响应式",
    format: "auto",
    responsive: true,
    priority: 2
  },

  // 文章页面广告位
  ARTICLE_TOP_BANNER: {
    id: "article_top_banner",
    slot: "7890123456",
    name: "文章页顶部横幅",
    format: "horizontal",
    responsive: true,
    priority: 1
  },
  ARTICLE_MIDDLE: {
    id: "article_middle",
    slot: "8901234567",
    name: "文章页中部",
    format: "rectangle",
    responsive: true,
    priority: 2
  },
  ARTICLE_BOTTOM: {
    id: "article_bottom",
    slot: "9012345678",
    name: "文章页底部",
    format: "auto",
    responsive: true,
    priority: 3
  },

  // 侧边栏广告位
  SIDEBAR_TOP: {
    id: "sidebar_top",
    slot: "0123456789",
    name: "侧边栏顶部",
    format: "vertical",
    responsive: false,
    priority: 1
  },
  SIDEBAR_BOTTOM: {
    id: "sidebar_bottom",
    slot: "1357924680",
    name: "侧边栏底部",
    format: "rectangle",
    responsive: true,
    priority: 2
  }
};

// 页面广告位映射
export const PAGE_AD_MAPPING: Record<string, string[]> = {
  home: ["HOME_TOP_BANNER", "HOME_MIDDLE_RESPONSIVE", "HOME_BOTTOM_LEFT", "HOME_BOTTOM_RIGHT"],
  levels: ["LEVELS_TOP_BANNER", "LEVELS_BOTTOM_RESPONSIVE"],
  article: ["ARTICLE_TOP_BANNER", "ARTICLE_MIDDLE", "ARTICLE_BOTTOM"],
  sidebar: ["SIDEBAR_TOP", "SIDEBAR_BOTTOM"]
};

// 根据页面类型获取广告配置
export function getAdsByPage(pageType: string): AdSlotConfig[] {
  const adIds = PAGE_AD_MAPPING[pageType] || [];
  return adIds
    .map(id => AD_SLOTS[id])
    .filter(Boolean)
    .sort((a, b) => a.priority - b.priority);
}

// 根据ID获取广告配置
export function getAdById(id: string): AdSlotConfig | undefined {
  return AD_SLOTS[id];
}

// 广告加载策略
export const AD_LOADING_STRATEGY = {
  // 延迟加载时间（毫秒）
  DELAY_TIME: 1000,
  
  // 重试次数
  MAX_RETRIES: 3,
  
  // 重试间隔（毫秒）
  RETRY_INTERVAL: 2000,
  
  // 超时时间（毫秒）
  TIMEOUT: 10000
};

// 广告刷新配置
export const AD_REFRESH_CONFIG = {
  // 是否启用自动刷新
  AUTO_REFRESH_ENABLED: true,
  
  // 刷新间隔（毫秒）
  REFRESH_INTERVAL: 30000, // 30秒
  
  // 最大刷新次数
  MAX_REFRESHES: 10,
  
  // 页面必须可见才刷新
  REQUIRE_VISIBILITY: true
};

