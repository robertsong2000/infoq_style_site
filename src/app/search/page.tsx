'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { articles } from '@/data/mock';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(query);

  useEffect(() => {
    setSearchQuery(query);
  }, [query]);

  const searchResults = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.summary.toLowerCase().includes(query.toLowerCase()) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(query.toLowerCase())
      ) ||
      article.category.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 搜索框 */}
      <div className="mb-8">
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索文章、技术话题..."
              className="w-full px-5 py-4 pl-12 text-lg bg-white border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none shadow-sm"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              搜索
            </button>
          </div>
        </form>
      </div>

      {query && (
        <div className="mb-6">
          <h1 className="text-xl text-gray-700">
            搜索 &quot;<span className="font-semibold text-gray-900">{query}</span>&quot; 的结果
            <span className="text-gray-500 ml-2">({searchResults.length} 篇文章)</span>
          </h1>
        </div>
      )}

      {/* 主内容区域 */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 搜索结果 */}
        <div className="flex-1">
          {query ? (
            searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {searchResults.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <svg
                  className="w-20 h-20 mx-auto text-gray-300 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  没有找到相关结果
                </h3>
                <p className="text-gray-500 mb-6">
                  尝试使用不同的关键词搜索
                </p>
                <div className="text-gray-600">
                  <p className="mb-2">搜索建议：</p>
                  <ul className="text-sm space-y-1">
                    <li>检查关键词拼写是否正确</li>
                    <li>尝试使用更通用的关键词</li>
                    <li>尝试使用较少的关键词</li>
                  </ul>
                </div>
              </div>
            )
          ) : (
            <div className="text-center py-16">
              <svg
                className="w-20 h-20 mx-auto text-gray-300 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                搜索技术文章
              </h3>
              <p className="text-gray-500 mb-6">
                输入关键词搜索你感兴趣的技术内容
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['React', 'Kubernetes', 'AI', 'TypeScript', '微服务', '性能优化'].map(
                  (tag) => (
                    <a
                      key={tag}
                      href={`/search?q=${tag}`}
                      className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {tag}
                    </a>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* 侧边栏 */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-14 bg-gray-200 rounded-xl max-w-2xl mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
