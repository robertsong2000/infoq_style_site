import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured' | 'compact';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  if (variant === 'featured') {
    return (
      <Link href={`/article/${article.id}`} className="group block">
        <article className="relative h-80 rounded-xl overflow-hidden">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs rounded-full mb-3">
              {article.category.name}
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-300 transition-colors">
              {article.title}
            </h2>
            <p className="text-gray-300 text-sm line-clamp-2 mb-3">{article.summary}</p>
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span>{article.author.name}</span>
              </div>
              <span>{article.publishedAt}</span>
              <span>{article.readTime}分钟阅读</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link href={`/article/${article.id}`} className="group block">
        <article className="flex items-start space-x-4 py-4 border-b border-gray-100 last:border-0">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
            <div className="flex items-center space-x-3 mt-2 text-sm text-gray-500">
              <span>{article.author.name}</span>
              <span>{article.views} 阅读</span>
            </div>
          </div>
          <div className="relative w-20 h-14 flex-shrink-0 rounded overflow-hidden">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.id}`} className="group block">
      <article className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center space-x-2 mb-3">
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded">
              {article.category.name}
            </span>
            <span className="text-gray-400 text-xs">{article.readTime}分钟阅读</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {article.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.summary}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image
                src={article.author.avatar}
                alt={article.author.name}
                width={28}
                height={28}
                className="rounded-full"
              />
              <span className="text-sm text-gray-700">{article.author.name}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-500">
              <span className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>{article.views}</span>
              </span>
              <span className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{article.likes}</span>
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
