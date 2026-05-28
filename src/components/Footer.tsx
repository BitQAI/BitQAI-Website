import React from 'react';
import { ImageIcon } from 'lucide-react';
import { mockContactInfo } from '../data/mock';

export function Footer() {
  const footerGroups = [
    {
      title: "服务",
      links: [
        { name: "定制软件开发", url: "#" },
        { name: "AI 应用集成", url: "#" },
        { name: "企业系统建设", url: "#" },
        { name: "技术咨询与实施", url: "#" }
      ]
    },
    {
      title: "公司",
      links: [
        { name: "关于我们", url: "#about" },
        { name: "项目列表", url: "#projects" },
        { name: "交流合作", url: "#process" },
        { name: "联系我们", url: "#contact" }
      ]
    }
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden flex items-center justify-center">
                <img
                  src="/favicon.ico"
                  alt="BitQAI Logo"
                  className="w-7 h-7 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                    if (fallback) fallback.style.display = "flex";
                  }}
                />
                <span className="hidden w-full h-full items-center justify-center text-primary-500">
                  <ImageIcon className="w-5 h-5" />
                </span>
              </div>
              <div>
                <p className="text-gray-900 font-display font-semibold text-lg tracking-wide">BitQAI</p>
                <p className="text-xs text-gray-400 tracking-wide">SOFTWARE & AI STUDIO</p>
              </div>
            </div>

            <p className="max-w-xl text-[15px] leading-7 text-gray-600">
              专注企业级软件与 AI 应用落地，以可靠架构和高质量交付，帮助客户将复杂需求转化为可持续增长的数字化能力。
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-gray-900 font-semibold text-sm mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      className="text-sm text-gray-500 hover:text-primary-500 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-gray-400">
            Copyright  © 2020-{new Date().getFullYear()} BitQAI 保留所有权利 官方网站：<a href="https://www.bitqai.com" className="text-primary-500 hover:underline">www.bitqai.com</a>
          </p>
          <p className="text-xs md:text-sm text-gray-400">
            联系电话：<a href={`tel:${mockContactInfo.phone}`} className="text-xs md:text-sm text-gray-400 hover:text-primary-500 transition-colors">{mockContactInfo.phone}（微信同号）</a>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-primary-500 transition-colors">
              使用条款
            </a>
            <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-primary-500 transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-primary-500 transition-colors">
              法律信息
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
