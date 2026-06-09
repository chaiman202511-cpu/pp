import { ArrowLeft, Clock, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { zhHK } from 'date-fns/locale';
import type { NewsItem } from '../types';
import { motion } from 'motion/react';

import { Key } from 'react';

interface NewsDetailProps {
  item: NewsItem;
  onBack: () => void;
  key?: Key | string | number | null;
}

export function NewsDetail({ item, onBack }: NewsDetailProps) {
  const date = item.pubDate ? new Date(item.pubDate) : new Date();

  // Extract img tag from content if available
  let imageUrl = null;
  if (item.content) {
    const imgMatch = item.content.match(/<img[^>]+src="([^">]+)"/);
    if (imgMatch) {
      imageUrl = imgMatch[1];
    }
  }

  // Check enclosure
  if (!imageUrl && item.enclosure?.url) {
    if (item.enclosure.type?.startsWith('image/')) {
        imageUrl = item.enclosure.url;
    }
  }

  // Abstract placeholder pattern
  if (!imageUrl) {
    let hash = 0;
    const str = item.guid || item.title || "";
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const seed = Math.abs(hash).toString(16);
    imageUrl = `https://picsum.photos/seed/${seed}/1200/600`;
  }

  // Clean content - strip image to avoid duplicate since we show it as hero
  const cleanContent = item.content 
    ? item.content.replace(/<img[^>]*>/g, '')
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 mt-4 max-w-4xl mx-auto"
    >
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gray-100">
        <img
          src={imageUrl}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://picsum.photos/1200/600?blur=4`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <button
          onClick={onBack}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 sm:p-3 rounded-full transition-colors font-medium border border-white/30 shadow-lg flex items-center space-x-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">返回</span>
        </button>

        <div className="absolute bottom-6 left-6 right-6 text-white">
          <div className="flex items-center space-x-2 mb-3 text-sm font-medium text-white/80">
            <Clock className="w-4 h-4" />
            <span>{formatDistanceToNow(date, { addSuffix: true, locale: zhHK })}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight drop-shadow-md">
            {item.title}
          </h1>
        </div>
      </div>

      <div className="p-6 sm:p-8 md:p-10 text-gray-800 text-lg leading-relaxed max-w-none">
        <div 
          className="[&>p]:mb-6 [&>p]:leading-loose [&>a]:text-blue-600 hover:[&>a]:text-blue-500 [&>img]:rounded-2xl [&>img]:my-6 [&_iframe]:w-full [&_iframe]:rounded-2xl [&_iframe]:my-6"
          dangerouslySetInnerHTML={{ __html: cleanContent || item.contentSnippet || '' }}
        />
        
        <div className="pt-6 border-t border-gray-100 flex justify-center">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 px-6 py-3 rounded-full font-semibold transition-colors border border-gray-200 hover:border-blue-200"
          >
            <span>在香港電台網站查看原文</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
