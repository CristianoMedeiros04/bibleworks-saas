// SermonIndex API Service
// Base URL: https://api.sermonindex.net/v1

const API_BASE = 'https://api.sermonindex.net/v1';

// Types
export interface SermonInfo {
  id: string;
  contributorSlug: string;
  contributorFullName: string;
  contributorImageUrl: string;
  title: string;
  description: string;
  mediaType: 'AUDIO' | 'VIDEO' | 'TEXT' | 'IMAGE';
  duration: number;
  thumbnailUrl: string;
  bibleReferences: BiblePassage[];
  topics: TopicInfo[];
  views: number;
  createdAt: string;
}

export interface SermonDetail extends SermonInfo {
  audio?: MediaElement;
  video?: MediaElement;
  transcript?: string;
}

export interface MediaElement {
  streamUrl: string;
  downloadUrl: string;
  srtUrl?: string;
  vttUrl?: string;
}

export interface BiblePassage {
  text: string;
  book: string;
  startChapter: number;
  startVerse: number;
  endChapter?: number;
  endVerse?: number;
}

export interface TopicInfo {
  slug: string;
  name: string;
}

export interface ContributorInfo {
  id: string;
  fullName: string;
  slug: string;
  imageUrl: string;
  type: string;
  sermonCount: number;
  hymnCount: number;
  bookCount: number;
}

export interface ContributorDetail extends ContributorInfo {
  bio: string;
  images: string[];
}

export interface BookInfo {
  id: string;
  contributorSlug: string;
  contributorFullName: string;
  contributorImageUrl: string;
  title: string;
  mediaType: string;
}

export interface BookDetail extends BookInfo {
  chapters: { title: string; number: number }[];
}

export interface BookChapter {
  title: string;
  number: number;
  streamUrl?: string;
  text: string;
}

export interface TopicDetail {
  id: string;
  slug: string;
  name: string;
  summary?: string;
  sermonCount: number;
}

export interface HymnInfo {
  id: string;
  title: string;
  contributorSlug: string;
  contributorFullName: string;
  contributorImageUrl?: string;
  mediaType: string;
  duration?: number;
  views?: number;
  audio?: {
    streamUrl: string;
    downloadUrl: string;
    srtUrl?: string;
    vttUrl?: string;
  };
}

export interface HymnDetail extends HymnInfo {
  audio?: {
    streamUrl: string;
    downloadUrl: string;
  };
}

export interface PaginatedResponse<T> {
  total: number;
  limit: number;
  offset: number;
  nextPage: number | null;
  values: T[];
}

// API Functions

// Sermons
export async function getSermons(params?: {
  title?: string;
  contributorId?: string;
  contributorSlug?: string;
  topic?: string;
  topicSlug?: string;
  book?: string;
  chapter?: number;
  verse?: number;
  mediaType?: string;
  sortBy?: 'views' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}): Promise<PaginatedResponse<SermonInfo>> {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
  }
  const response = await fetch(`${API_BASE}/sermons?${searchParams}`);
  if (!response.ok) throw new Error('Failed to fetch sermons');
  return response.json();
}

export async function getSermonById(id: string): Promise<SermonDetail> {
  const response = await fetch(`${API_BASE}/sermons/id/${id}`);
  if (!response.ok) throw new Error('Failed to fetch sermon');
  return response.json();
}

export async function getFeaturedSermons(): Promise<PaginatedResponse<SermonInfo>> {
  const response = await fetch(`${API_BASE}/sermons/featured`);
  if (!response.ok) throw new Error('Failed to fetch featured sermons');
  return response.json();
}

export async function getRecentlyViewedSermons(): Promise<PaginatedResponse<SermonInfo>> {
  const response = await fetch(`${API_BASE}/sermons/viewed`);
  if (!response.ok) throw new Error('Failed to fetch recently viewed sermons');
  return response.json();
}

export async function getRecentlyUploadedSermons(): Promise<PaginatedResponse<SermonInfo>> {
  const response = await fetch(`${API_BASE}/sermons/uploaded`);
  if (!response.ok) throw new Error('Failed to fetch recently uploaded sermons');
  return response.json();
}

// Contributors (Speakers)
export async function getContributors(params?: {
  fullName?: string;
  content?: 'SERMONS' | 'HYMNS' | 'BOOKS';
  sortBy?: 'fullName' | 'sermons';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}): Promise<PaginatedResponse<ContributorInfo>> {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
  }
  const response = await fetch(`${API_BASE}/contributors?${searchParams}`);
  if (!response.ok) throw new Error('Failed to fetch contributors');
  return response.json();
}

export async function getContributorById(id: string): Promise<ContributorDetail> {
  const response = await fetch(`${API_BASE}/contributors/id/${id}`);
  if (!response.ok) throw new Error('Failed to fetch contributor');
  return response.json();
}

export async function getContributorBySlug(slug: string): Promise<ContributorDetail> {
  const response = await fetch(`${API_BASE}/contributors/slug/${slug}`);
  if (!response.ok) throw new Error('Failed to fetch contributor');
  return response.json();
}

export async function getFeaturedContributors(content: string = 'SERMONS'): Promise<PaginatedResponse<ContributorInfo>> {
  const response = await fetch(`${API_BASE}/contributors/featured/content/${content}`);
  if (!response.ok) throw new Error('Failed to fetch featured contributors');
  return response.json();
}

// Books
export async function getBooks(params?: {
  title?: string;
  contributorId?: string;
  contributorSlug?: string;
  mediaType?: string;
  limit?: number;
  offset?: number;
}): Promise<PaginatedResponse<BookInfo>> {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
  }
  const response = await fetch(`${API_BASE}/books?${searchParams}`);
  if (!response.ok) throw new Error('Failed to fetch books');
  return response.json();
}

export async function getBookById(id: string): Promise<BookDetail> {
  const response = await fetch(`${API_BASE}/books/id/${id}`);
  if (!response.ok) throw new Error('Failed to fetch book');
  return response.json();
}

export async function getBookChapter(bookId: string, chapterNumber: number): Promise<BookChapter> {
  const response = await fetch(`${API_BASE}/books/id/${bookId}/chapter/${chapterNumber}`);
  if (!response.ok) throw new Error('Failed to fetch chapter');
  return response.json();
}

// Topics
export async function getTopics(params?: {
  name?: string;
  sortBy?: 'name' | 'sermons';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}): Promise<PaginatedResponse<TopicDetail>> {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
  }
  const response = await fetch(`${API_BASE}/topics?${searchParams}`);
  if (!response.ok) throw new Error('Failed to fetch topics');
  return response.json();
}

export async function getTopicById(id: string): Promise<TopicDetail> {
  const response = await fetch(`${API_BASE}/topics/id/${id}`);
  if (!response.ok) throw new Error('Failed to fetch topic');
  return response.json();
}

export async function getTopicBySlug(slug: string): Promise<TopicDetail> {
  const response = await fetch(`${API_BASE}/topics/slug/${slug}`);
  if (!response.ok) throw new Error('Failed to fetch topic');
  return response.json();
}

// Hymns
export async function getHymns(params?: {
  title?: string;
  contributorId?: string;
  contributorSlug?: string;
  limit?: number;
  offset?: number;
}): Promise<PaginatedResponse<HymnInfo>> {
  const searchParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
  }
  const response = await fetch(`${API_BASE}/hymns?${searchParams}`);
  if (!response.ok) throw new Error('Failed to fetch hymns');
  return response.json();
}

export async function getHymnById(id: string): Promise<HymnInfo> {
  const response = await fetch(`${API_BASE}/hymns/id/${id}`);
  if (!response.ok) throw new Error('Failed to fetch hymn');
  return response.json();
}

// Utility functions
export function formatDuration(seconds: number): string {
  if (!seconds) return '';
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function formatViews(views: number): string {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
}
