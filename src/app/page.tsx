import { articles } from '@/data/mock';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';

export default function Home() {
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 轮播/精选区域 */}
      <section className="mb-8">
        <ArticleCard article={featuredArticle} variant="featured" />
      </section>

      {/* 主内容区域 */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 文章列表 */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">最新文章</h2>
            <div className="flex items-center space-x-2">
              <button className="px-4 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-full">
                最新
              </button>
              <button className="px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                热门
              </button>
              <button className="px-4 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                推荐
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* 加载更多 */}
          <div className="mt-8 text-center">
            <button className="px-8 py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              加载更多
            </button>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
