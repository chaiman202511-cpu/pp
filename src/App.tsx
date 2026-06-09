import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { NewsCard } from './components/NewsCard';
import { NewsDetail } from './components/NewsDetail';
import type { NewsItem, NewsFeed } from './types';
import { AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [feed, setFeed] = useState<NewsFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/news');
      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }
      const data: NewsFeed = await response.json();
      setFeed(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    
    // Auto refresh every 5 minutes
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // When an item is selected, scroll to top
  useEffect(() => {
    if (selectedItem) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedItem]);

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Header 
        lastUpdated={lastUpdated} 
        onRefresh={fetchNews} 
        isRefreshing={loading} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {selectedItem ? (
            <NewsDetail 
              key="detail" 
              item={selectedItem} 
              onBack={() => setSelectedItem(null)} 
            />
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {error ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 border border-red-100 rounded-3xl p-8 text-center max-w-2xl mx-auto flex flex-col items-center shadow-sm"
                >
            <AlertCircle className="w-12 h-12 text-red-400 mb-4" />
            <h3 className="text-lg font-bold text-red-800 mb-2">抱歉，無法載入新聞</h3>
            <p className="text-red-600 mb-6">{error}</p>
            <button 
              onClick={fetchNews}
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              重試
            </button>
          </motion.div>
        ) : loading && !feed ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
              >
                <div className="h-48 bg-gray-100 animate-pulse"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-100 rounded-md w-3/4 mb-4 animate-pulse"></div>
                  <div className="space-y-2 mb-6">
                    <div className="h-4 bg-gray-100 rounded-md w-full animate-pulse"></div>
                    <div className="h-4 bg-gray-100 rounded-md w-5/6 animate-pulse"></div>
                  </div>
                  <div className="pt-4 border-t border-gray-50 flex justify-between">
                    <div className="h-6 bg-gray-100 rounded-full w-24 animate-pulse"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : feed?.items ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {feed.items.map((item, index) => (
              <NewsCard 
                key={item.guid || index} 
                item={item} 
                index={index} 
                onClick={() => setSelectedItem(item)} 
              />
            ))}
          </motion.div>
        ) : null}
        
        {feed && !loading && feed.items.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-500 font-medium"
          >
            目前沒有新聞更新。
          </motion.div>
        )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
