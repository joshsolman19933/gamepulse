export interface Article {
  id: string;
  slug: string;
  title: string;
  type: 'TEST' | 'HÍR' | 'GUIDE' | 'KRITIKA' | 'FEATURE' | 'PREVIEW';
  status: 'draft' | 'review' | 'scheduled' | 'published';
  content: unknown[];
  excerpt: string;
  coverImage: string;
  author: User;
  game?: Game;
  score?: Score;
  publishedAt: string;
  readTime: number;
  views: number;
  tags: Tag[];
}

export interface Score {
  graphics: number;
  audio: number;
  gameplay: number;
  story: number;
  value: number;
  total: number;
  verdict: 'KÖTELEZŐ' | 'AJÁNLOTT' | 'MEGFONTOLHATÓ' | 'KERÜLD';
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  platforms: string[];
  genres: string[];
  coverUrl: string;
  editorialScore?: number;
  userScore?: number;
  metacritic?: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  role: 'admin' | 'editor' | 'author' | 'user';
  bio?: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  articleId: string;
  userId: string;
  parentId?: string;
  body: string;
  likes: number;
  status: 'visible' | 'hidden' | 'deleted';
  createdAt: string;
  user?: User;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  color?: string;
}
