import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Search, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Analyze Resume', icon: FileText, path: '/analyze?type=resume' },
    { name: 'Study Assistant', icon: Search, path: '/analyze?type=study' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border hidden md:flex flex-col transition-colors z-20">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">A</span>
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
          AI SaaS
        </span>
      </div>

      <div className="flex-1 px-4 py-4 space-y-2">
        {links.map((link) => {
          const isActive = location.pathname === link.path.split('?')[0] && 
                          (link.path.includes('?') ? location.search === `?${link.path.split('?')[1]}` : true);
          
          return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all relative ${
                isActive 
                  ? 'text-primary-600 dark:text-primary-400 font-medium' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-50 dark:bg-primary-900/20 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <link.icon size={20} className="relative z-10" />
              <span className="relative z-10">{link.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-dark-border">
        <button className="flex items-center space-x-3 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-4 py-2 w-full transition-colors">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
