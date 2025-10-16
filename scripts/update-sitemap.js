#!/usr/bin/env node

/**
 * 更新sitemap.xml中关卡详情页面的链接
 * 
 * 此脚本用于自动生成关卡详情页面的sitemap条目，支持自定义关卡序号区间
 * 使用方法: node update-sitemap.js [minLevel] [maxLevel]
 * 
 * 示例:
 * - node update-sitemap.js 1 100  # 更新1-100关的sitemap条目
 * - node update-sitemap.js 71 150 # 更新71-150关的sitemap条目
 */

const fs = require('fs');
const path = require('path');
const { parseArgs } = require('util');

// 支持的语言列表
const SUPPORTED_LANGUAGES = [
  'en', 'zh', 'zh-hant', 'fr','de','ja', 'ko', 'ar', 'es', 'it', 'pt', 'ru'
];

// 网站域名
const DOMAIN = 'https://gamename.org';

// sitemap文件路径
const SITEMAP_PATH = path.join(process.cwd(), 'public', 'sitemap.xml');

// 解析命令行参数
const parseCommandLineArgs = () => {
  const args = process.argv.slice(2);
  
  // 默认值
  let minLevel = 1;
  let maxLevel = 100;
  
  if (args.length >= 1) {
    const min = parseInt(args[0], 10);
    if (!isNaN(min) && min > 0) {
      minLevel = min;
    } else {
      console.error('错误: 最小关卡序号必须是正整数');
      process.exit(1);
    }
  }
  
  if (args.length >= 2) {
    const max = parseInt(args[1], 10);
    if (!isNaN(max) && max >= minLevel) {
      maxLevel = max;
    } else {
      console.error('错误: 最大关卡序号必须是大于或等于最小关卡序号的整数');
      process.exit(1);
    }
  }
  
  return { minLevel, maxLevel };
};

// 生成单个关卡的sitemap条目
const generateLevelEntry = (levelNumber) => {
  const lastmod = '2025-07-01T00:00:00+00:00'; // 最后修改时间
  const priority = '0.8'; // 优先级
  
  let entry = `
  <!-- 第${levelNumber}关 -->
  <url>
    <loc>${DOMAIN}/levels/${levelNumber}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>`;
  
  // 为每种语言添加替代链接
  SUPPORTED_LANGUAGES.forEach(lang => {
    entry += `
    <xhtml:link rel="alternate" hreflang="${lang}" href="${DOMAIN}/${lang}/levels/${levelNumber}"/>`;
  });
  
  // 添加默认语言链接
  entry += `
    <xhtml:link rel="alternate" hreflang="x-default" href="${DOMAIN}/levels/${levelNumber}"/>
  </url>
  `;
  
  return entry;
};

// 更新sitemap文件
const updateSitemap = (minLevel, maxLevel) => {
  try {
    // 读取现有的sitemap文件
    let sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf8');
    
    // 查找游戏关卡详情页注释的位置
    const levelSectionStart = sitemapContent.indexOf('<!-- 游戏关卡详情页 -->');
    
    if (levelSectionStart === -1) {
      console.error('错误: 在sitemap.xml中未找到"<!-- 游戏关卡详情页 -->"标记');
      process.exit(1);
    }
    
    // 查找关卡详情页部分的结束位置
    let levelSectionEnd = sitemapContent.indexOf('<!-- 法律页面 -->', levelSectionStart);
    if (levelSectionEnd === -1) {
      // 如果没有找到下一个注释标记，则使用倒数第二个</url>标签的位置
      const lastUrlPos = sitemapContent.lastIndexOf('</url>');
      if (lastUrlPos !== -1) {
        levelSectionEnd = sitemapContent.indexOf('\n', lastUrlPos) + 1;
      } else {
        // 如果连</url>都找不到，则使用倒数第二个</urlset>标签的位置
        levelSectionEnd = sitemapContent.lastIndexOf('</urlset>');
      }
    }
    
    // 提取sitemap的前半部分和后半部分
    const sitemapPrefix = sitemapContent.substring(0, levelSectionStart);
    const sitemapSuffix = sitemapContent.substring(levelSectionEnd);
    
    // 生成新的关卡详情页部分
    let newLevelSection = '<!-- 游戏关卡详情页 -->\n';
    newLevelSection += `<!-- 第${minLevel}到${maxLevel}关的游戏详情页 -->\n`;
    
    // 生成每个关卡的条目
    for (let level = minLevel; level <= maxLevel; level++) {
      newLevelSection += generateLevelEntry(level);
    }
    
    // 组合新的sitemap内容
    const newSitemapContent = sitemapPrefix + newLevelSection + sitemapSuffix;
    
    // 写入更新后的sitemap文件
    fs.writeFileSync(SITEMAP_PATH, newSitemapContent, 'utf8');
    
    console.log(`成功更新sitemap.xml，添加了第${minLevel}到${maxLevel}关的详情页链接`);
  } catch (error) {
    console.error('更新sitemap.xml时发生错误:', error);
    process.exit(1);
  }
};

// 主函数
const main = () => {
  const { minLevel, maxLevel } = parseCommandLineArgs();
  
  console.log(`正在更新sitemap.xml，添加第${minLevel}到${maxLevel}关的详情页链接...`);
  
  // 检查sitemap文件是否存在
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error(`错误: 在${SITEMAP_PATH}找不到sitemap.xml文件`);
    process.exit(1);
  }
  
  updateSitemap(minLevel, maxLevel);
};

// 执行主函数
main(); 