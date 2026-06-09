export interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  contentSnippet?: string;
  content?: string;
  guid?: string;
  enclosure?: { url: string; type?: string };
}

export interface NewsFeed {
  title: string;
  description: string;
  link: string;
  items: NewsItem[];
}
