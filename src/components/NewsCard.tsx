import { formatDistanceToNow } from 'date-fns';
import { zhHK } from 'date-fns/locale';
import { ExternalLink, Clock, PlayCircle } from 'lucide-react';
import type { NewsItem } from '../types';
import type { Key } from 'react';
import { motion } from 'motion/react';

interface NewsCardProps {
  item: NewsItem;
  key?: Key;
  index: number;
  onClick?: () => void;
}

// Simple hash function for consistent placeholder image seed based on string
const getHashStr = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash).toString(16);
};

export function NewsCard({ item, index, onClick }: NewsCardProps) {
  const date = item.pubDate ? new Date(item.pubDate) : new Date();
  
  // Clean up content snippet if needed (RSS sometimes has HTML tags in snippet)
  const cleanSnippet = item.contentSnippet 
    ? item.contentSnippet.replace(/<[^>]*>?/gm, '').trim() 
    : '';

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
    // Only use if it's an image
    if (item.enclosure.type?.startsWith('image/')) {
        imageUrl = item.enclosure.url;
    }
  }

  // Fallback beautiful thumbnail
  if (!imageUrl) {
    const seed = getHashStr(item.guid || item.title || index.toString());
    // Abstract nature/city placeholder pattern
    imageUrl = `https://picsum.photos/seed/${seed}/600/400`;
  }

  // Gradient selection based on index for fallback if image fails, and for hover overlays
  const gradients = [
    'from-blue-500/20 to-purple-500/20',
    'from-emerald-500/20 to-teal-500/20',
    'from-orange-500/20 to-red-500/20',
    'from-pink-500/20 to-rose-500/20',
    'from-indigo-500/20 to-cyan-500/20',
    'from-violet-500/20 to-fuchsia-500/20',
  ];
  const overlayGradient = gradients[index % gradients.length];

  return (
    <motion.button 
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative text-left"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-50 flex-shrink-0">
        <img 
          src={imageUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            // Fallback if picsum fails occasionally
            (e.target as HTMLImageElement).src = `https://picsum.photos/600/400?blur=4`;
          }}
        />
        <div className={`absolute inset-0 bg-gradient-to-tr ${overlayGradient} mix-blend-multiply opacity-50 group-hover:opacity-80 transition-opacity duration-300`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent"></div>
        
        {/* Play icon if it's an audio/video item (common in RTHK) */}
        {(item.enclosure?.type?.startsWith('audio') || item.enclosure?.type?.startsWith('video')) && (
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white border border-white/30 shadow-lg">
               <PlayCircle className="w-5 h-5" />
            </div>
        )}
      </div>

      <div className="flex flex-col p-6 flex-grow">
        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
          {item.title}
        </h2>
        
        {cleanSnippet && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
            {cleanSnippet}
          </p>
        )}
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex items-center space-x-1.5 text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1.5 rounded-full border border-gray-100">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            <span>
              {formatDistanceToNow(date, { addSuffix: true, locale: zhHK })}
            </span>
          </div>
          <div className="flex items-center space-x-1 font-semibold text-blue-600 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
            <span className="text-sm">閱讀全文</span>
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
