import { TrendingUp, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  lastUpdated: Date | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function Header({ lastUpdated, onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="relative overflow-hidden bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10 bg-opacity-95 backdrop-blur-md">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center py-5 space-y-4 sm:space-y-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-500/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                投資達人小芯芯<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 ml-2">每日新聞</span>
              </h1>
              <p className="text-sm font-medium text-gray-500 mt-0.5">
                為您精選香港電台最新本地焦點
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            {lastUpdated && (
              <span className="text-xs text-gray-400 font-medium bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                最後更新: {lastUpdated.toLocaleTimeString('zh-HK')}
              </span>
            )}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 bg-gradient-to-r from-gray-50 to-white hover:from-blue-50 hover:to-indigo-50 text-gray-700 hover:text-blue-700 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm border border-gray-200 hover:border-blue-200 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-500' : ''}`} />
              <span>更新</span>
            </button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
