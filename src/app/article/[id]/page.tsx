import Image from 'next/image';
import Link from 'next/link';
import { articles } from '@/data/mock';
import { notFound } from 'next/navigation';
import CommentSection from '@/components/CommentSection';
import ArticleCard from '@/components/ArticleCard';

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter((a) => a.id !== id && a.category.id === article.category.id)
    .slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 面包屑导航 */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600">首页</Link>
        <span>/</span>
        <Link href={`/category/${article.category.slug}`} className="hover:text-blue-600">
          {article.category.name}
        </Link>
        <span>/</span>
        <span className="text-gray-900 truncate max-w-xs">{article.title}</span>
      </nav>

      {/* 文章头部 */}
      <header className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Link
            href={`/category/${article.category.slug}`}
            className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full hover:bg-blue-200 transition-colors"
          >
            {article.category.name}
          </Link>
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          {article.title}
        </h1>

        <p className="text-lg text-gray-600 mb-6">{article.summary}</p>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <Image
              src={article.author.avatar}
              alt={article.author.name}
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <p className="font-medium text-gray-900">{article.author.name}</p>
              <p className="text-sm text-gray-500">
                {article.author.company} · {article.author.position}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{article.publishedAt}</span>
            <span>{article.readTime}分钟阅读</span>
            <span>{article.views} 阅读</span>
          </div>
        </div>
      </header>

      {/* 封面图 */}
      <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-8">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>

      {/* 文章内容 */}
      <article className="article-content mb-12">
        <div dangerouslySetInnerHTML={{ __html: formatContent(article.content) }} />
      </article>

      {/* 文章操作 */}
      <div className="flex items-center justify-between py-6 border-t border-b border-gray-200 mb-8">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>{article.likes} 赞</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-yellow-500 hover:bg-yellow-50 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span>收藏</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span>分享</span>
          </button>
        </div>
      </div>

      {/* 作者信息 */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8">
        <div className="flex items-start space-x-4">
          <Image
            src={article.author.avatar}
            alt={article.author.name}
            width={64}
            height={64}
            className="rounded-full"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{article.author.name}</h3>
                <p className="text-sm text-gray-500">
                  {article.author.company} · {article.author.position}
                </p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                关注
              </button>
            </div>
            <p className="text-gray-600">{article.author.bio}</p>
          </div>
        </div>
      </div>

      {/* 评论区 */}
      <CommentSection comments={article.comments} />

      {/* 相关文章 */}
      {relatedArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">相关文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((relatedArticle) => (
              <ArticleCard key={relatedArticle.id} article={relatedArticle} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function formatContent(content: string): string {
  return content
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/## (.+)/g, '<h2>$1</h2>')
    .replace(/### (.+)/g, '<h3>$1</h3>')
    .replace(/- (.+)/g, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');
}
