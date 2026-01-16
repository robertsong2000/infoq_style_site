import { articles, categories } from '@/data/mock';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryArticles = articles.filter(
    (article) => article.category.slug === slug
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 分类头部 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.description}</p>
      </div>

      {/* 分类标签 */}
      <div className="flex items-center space-x-2 mb-8 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`/category/${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
              cat.slug === slug
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat.name}
          </a>
        ))}
      </div>

      {/* 主内容区域 */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 文章列表 */}
        <div className="flex-1">
          {categoryArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoryArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* 加载更多 */}
              <div className="mt-8 text-center">
                <button className="px-8 py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  加载更多
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <svg
                className="w-16 h-16 mx-auto text-gray-300 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无文章</h3>
              <p className="text-gray-500">该分类下还没有文章</p>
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
