import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FileText, Database, ArrowRight, Clock, Star, History } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };
        const { data } = await axios.get('/api/history', config);
        setHistory(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  const resumeHistory = history.filter(h => h.type === 'resume');
  const studyHistory = history.filter(h => h.type === 'study');

  const HistoryCard = ({ item }) => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-5 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-xl ${item.type === 'resume' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'}`}>
            {item.type === 'resume' ? <FileText size={20} /> : <Database size={20} />}
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[150px] md:max-w-xs" title={item.originalTitle}>
              {item.originalTitle}
            </h4>
            <div className="flex items-center text-xs text-slate-500 mt-1">
              <Clock size={12} className="mr-1" />
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        {item.type === 'resume' && item.analysisResult?.score && (
          <div className="flex items-center space-x-1 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-lg text-xs font-bold">
            <Star size={12} />
            <span>{item.analysisResult.score}/100</span>
          </div>
        )}
      </div>

      <div className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
        {item.type === 'resume' 
          ? `Strengths: ${item.analysisResult?.strengths?.join(', ') || 'See report'}`
          : `Summary: ${item.analysisResult?.summary || 'See details'}`
        }
      </div>

      <button className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center group-hover:translate-x-1 transition-transform">
        View details <ArrowRight size={16} className="ml-1" />
      </button>
    </motion.div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">Here is what's happening with your AI analyses today.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="p-6 bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <FileText size={100} className="text-white" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2 relative z-10">Resume Analysis</h3>
          <p className="text-primary-100 mb-6 max-w-sm relative z-10">Upload your resume to get an instant ATS score and actionable multi-point improvements.</p>
          <Link to="/analyze?type=resume" className="inline-flex items-center px-4 py-2 bg-white text-primary-700 font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow relative z-10">
            Start Analysis
          </Link>
        </div>

        <div className="p-6 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Database size={100} className="text-white" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2 relative z-10">Study Assistant</h3>
          <p className="text-slate-300 mb-6 max-w-sm relative z-10">Paste a topic or query and let our AI break it down, summarize it, and provide key takeaways.</p>
          <Link to="/analyze?type=study" className="inline-flex items-center px-4 py-2 bg-white text-slate-800 font-semibold rounded-xl shadow-sm hover:shadow-md transition-shadow relative z-10">
            New Query
          </Link>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Recent Activity</h2>
          <button className="text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors">View all</button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse bg-slate-200 dark:bg-slate-800 h-40 rounded-2xl"></div>
            ))}
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-12 bg-white border border-dashed border-slate-300 dark:bg-dark-card dark:border-dark-border rounded-2xl">
            <div className="bg-slate-100 dark:bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <History size={24} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-1">No history yet</h3>
            <p className="text-slate-500">Run your first analysis to see it here.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.slice(0, 6).map((item) => (
              <HistoryCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
