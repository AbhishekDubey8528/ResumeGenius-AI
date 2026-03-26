import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Zap, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-xl font-bold">AI SaaS</span>
        </div>
        <div className="space-x-4">
          <Link to="/login" className="font-medium hover:text-primary-600 transition-colors">Log in</Link>
          <Link to="/signup" className="px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium rounded-full hover:shadow-lg transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-20 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold text-sm mb-6 inline-block">
            ✨ Introducing AI-Powered Insights
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Supercharge your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">Resume & Studies</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            Upload your resume for instant ATS analysis or query our AI study assistant to break down complex topics into simple terms.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/signup" className="px-8 py-4 bg-primary-600 text-white rounded-full font-bold text-lg hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-500/30 transition-all flex items-center space-x-2 w-full sm:w-auto justify-center">
              <span>Start for free</span>
              <ArrowRight size={20} />
            </Link>
            <a href="#features" className="px-8 py-4 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-full font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all w-full sm:w-auto justify-center flex items-center">
              Learn more
            </a>
          </div>
        </motion.div>

        <div id="features" className="mt-32 grid md:grid-cols-3 gap-8 text-left">
          {[
            { icon: Bot, title: 'AI Resume Analysis', desc: 'Get an instant ATS score and actionable improvements from our fine-tuned AI.' },
            { icon: Zap, title: 'Study Assistant', desc: 'Break down complex dense material into digestible key points and summaries quickly.' },
            { icon: Shield, title: 'Secure & Private', desc: 'Your data is encrypted and securely stored. We never train public models on your private data.' }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
