export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: Author;
  category: Category;
  tags: string[];
  coverImage: string;
  publishedAt: string;
  readTime: number;
  views: number;
  likes: number;
  comments: Comment[];
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  company?: string;
  position?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
}

export interface Comment {
  id: string;
  content: string;
  author: Author;
  createdAt: string;
  likes: number;
  replies?: Comment[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio?: string;
  company?: string;
  position?: string;
  followers: number;
  following: number;
  articles: Article[];
  favorites: Article[];
}
