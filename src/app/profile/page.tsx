'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { currentUser } from '@/data/mock';
import ArticleCard from '@/components/ArticleCard';

type TabType = 'articles' | 'favorites' | 'following' | 'settings';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>('articles');
  const user = currentUser;

  const tabs = [
    { id: 'articles' as TabType, label: '我的文章', count: user.articles.length },
    { id: 'favorites' as TabType, label: '我的收藏', count: user.favorites.length },
    { id: 'following' as TabType, label: '我的关注', count: user.following },
    { id: 'settings' as TabType, label: '账号设置', count: null },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* 用户信息卡片 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <Image
            src={user.avatar}
            alt={user.name}
            width={120}
            height={120}
            className="rounded-full"
          />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{user.name}</h1>
            <p className="text-gray-500 mb-2">
              {user.company} · {user.position}
            </p>
            <p className="text-gray-600 mb-4">{user.bio}</p>
            <div className="flex items-center justify-center md:justify-start space-x-6 text-sm">
              <div>
                <span className="font-semibold text-gray-900">{user.followers}</span>
                <span className="text-gray-500 ml-1">关注者</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">{user.following}</span>
                <span className="text-gray-500 ml-1">关注中</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">{user.articles.length}</span>
                <span className="text-gray-500 ml-1">文章</span>
              </div>
            </div>
          </div>
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            编辑资料
          </button>
        </div>
      </div>

      {/* 标签页导航 */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* 标签页内容 */}
      <div>
        {activeTab === 'articles' && (
          <div>
            {user.articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {user.articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="article"
                title="还没有发布文章"
                description="开始写作，分享你的技术见解"
                action="写文章"
              />
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            {user.favorites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {user.favorites.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="bookmark"
                title="还没有收藏"
                description="浏览文章，收藏你感兴趣的内容"
                action="浏览文章"
              />
            )}
          </div>
        )}

        {activeTab === 'following' && (
          <EmptyState
            icon="users"
            title="还没有关注任何人"
            description="关注感兴趣的作者，获取最新动态"
            action="发现作者"
          />
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">账号设置</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  用户名
                </label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  邮箱
                </label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  个人简介
                </label>
                <textarea
                  defaultValue={user.bio}
                  rows={3}
                  className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  公司
                </label>
                <input
                  type="text"
                  defaultValue={user.company}
                  className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  职位
                </label>
                <input
                  type="text"
                  defaultValue={user.position}
                  className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="pt-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  保存更改
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: string;
  title: string;
  description: string;
  action: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    article: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    bookmark: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
    users: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  };

  return (
    <div className="text-center py-16">
      <div className="text-gray-300 mb-4 flex justify-center">{icons[icon]}</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6">{description}</p>
      <Link
        href="/"
        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        {action}
      </Link>
    </div>
  );
}
