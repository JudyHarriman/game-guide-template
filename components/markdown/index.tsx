"use client";

import "highlight.js/styles/atom-one-dark.min.css";
import "./markdown.css";

import MarkdownIt from "markdown-it";
import type { Options as MarkdownOptions } from "markdown-it";
import React, { useEffect, useRef } from "react";
import hljs from "highlight.js";

// 内联脚本修复isSpace错误
function useMarkdownRenderer() {
  useEffect(() => {
    // 在全局作用域添加isSpace函数解决错误
    // @ts-ignore
    if (typeof window !== 'undefined' && !window.isSpace) {
      // @ts-ignore
      window.isSpace = function(code: number) {
        return code === 0x20 || code === 0x09 || code === 0x0A || code === 0x0D;
      };
    }
  }, []);
}

// 处理markdown内容，清除可能导致问题的特殊字符
function sanitizeContent(content: string): string {
  if (!content) return '';
  
  // 移除零宽字符
  let cleanContent = content
    .replace(/\u200B/g, '') // 零宽空格
    .replace(/\u200C/g, '') // 零宽非连接符
    .replace(/\u200D/g, '') // 零宽连接符
    .replace(/\uFEFF/g, ''); // 零宽不换行空格
    
  // 确保有序列表项的正确格式
  cleanContent = cleanContent
    // 确保有序列表前有空行
    .replace(/^(\d+\.\s)/gm, (match, p1, offset) => {
      if (offset === 0) return p1; // 文件开头不添加空行
      const prevChar = cleanContent[offset - 1];
      return (prevChar !== '\n' && prevChar !== '\r') ? '\n' + p1 : p1;
    })
    // 确保列表项之间有正确的间距
    .replace(/^-\s+(.+)$/gm, (match, p1, offset) => {
      if (offset === 0) return match; // 文件开头不添加空行
      const prevChar = cleanContent[offset - 1];
      return (prevChar !== '\n' && prevChar !== '\r') ? '\n' + match : match;
    });
    
  return cleanContent;
}

export default function Markdown({ content }: { content: string }) {
  // 使用修复
  useMarkdownRenderer();
  const markdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!markdownRef.current) return;
    
    try {
      // 创建markdown-it实例并配置
      const options: MarkdownOptions = {
        html: true,          // 启用HTML标签
        breaks: true,        // 转换'\n'为<br>
        linkify: true,       // 自动转换URL为链接
        typographer: false,  // 禁用排版功能以避免错误
        highlight: function (str: string, lang: string): string {
          if (lang && hljs.getLanguage(lang)) {
            try {
              return `<pre class="hljs"><code>${
                hljs.highlight(str, { language: lang, ignoreIllegals: true }).value
              }</code></pre>`;
            } catch (err) {
              console.error('Highlight error:', err);
            }
          }
          
          // 这里我们需要先初始化md
          return `<pre class="hljs"><code>${str}</code></pre>`;
        }
      };
      
      const md = new MarkdownIt(options);
      
      // 增强有序列表和无序列表的渲染
      if (md.renderer.rules) {
        md.renderer.rules.list_item_open = function () {
          return '<li class="mb-1">';
        };
      }
      
      // 预处理内容
      const cleanContent = sanitizeContent(content);
      
      // 渲染并插入HTML
      const html = md.render(cleanContent);
      markdownRef.current.innerHTML = html;
      
      // 手动添加样式修复
      if (markdownRef.current) {
        // 查找并修复有序列表
        const orderedLists = markdownRef.current.querySelectorAll('ol');
        orderedLists.forEach(ol => {
          ol.classList.add('list-decimal', 'pl-8', 'mb-4', 'space-y-1');
        });
        
        // 查找并修复无序列表
        const unorderedLists = markdownRef.current.querySelectorAll('ul');
        unorderedLists.forEach(ul => {
          ul.classList.add('list-disc', 'pl-8', 'mb-4', 'space-y-1');
        });
        
        // 确保链接样式正确
        const links = markdownRef.current.querySelectorAll('a');
        links.forEach(a => {
          a.classList.add('text-blue-500', 'hover:underline');
        });
        
        // 确保引用样式
        const blockquotes = markdownRef.current.querySelectorAll('blockquote');
        blockquotes.forEach(bq => {
          bq.classList.add('border-l-4', 'border-gray-300', 'pl-4', 'italic', 'my-4');
        });
      }
    } catch (error) {
      console.error('Markdown rendering error:', error);
      // 显示错误
      if (markdownRef.current) {
        markdownRef.current.innerHTML = `
          <div class="p-4 border border-red-300 rounded">
            <p class="text-red-500">渲染出错: ${error instanceof Error ? error.message : '未知错误'}</p>
            <pre class="mt-2 p-2 bg-gray-100 rounded overflow-auto text-sm">${
              typeof content === 'string' ? content.substring(0, 200) + '...' : '无内容'
            }</pre>
          </div>
        `;
      }
    }
  }, [content]);
  
  return <div ref={markdownRef} className="max-w-full overflow-x-auto markdown" />;
}
