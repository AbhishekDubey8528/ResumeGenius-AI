import { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle, AlertCircle, Loader2, Sparkles, BookOpen } from 'lucide-react';

const Analyze = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get('type') || 'resume';
  
  const { user } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyzeResume = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const config = {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}` 
        }
      };
      
      const { data } = await axios.post('/api/analyze/resume', formData, config);
      setResult(data.analysisResult);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing resume');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeQuery = async (e) => {
    e.preventDefault();
    if (!query) {
      setError('Please enter a query');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const config = {
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}` 
        }
      };
      
      const { data } = await axios.post('/api/analyze/query', { query }, config);
      setResult(data.analysisResult);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing query');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
          {type === 'resume' ? <><Sparkles className="mr-3 text-primary-500" /> Resume Analyzer</> : <><BookOpen className="mr-3 text-blue-500" /> Study Assistant</>}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          {type === 'resume' 
            ? 'Upload your PDF resume to receive actionable AI-driven feedback.' 
            : 'Enter a topic to get a comprehensive AI-generated summary and key takeaways.'}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl p-6 shadow-sm">
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm flex items-center">
                <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                {error}
              </div>
            )}

            {type === 'resume' ? (
              <form onSubmit={handleAnalyzeResume}>
                <div 
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${file ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' : 'border-slate-300 dark:border-slate-700 hover:border-primary-400'}`}
                >
                  <UploadCloud size={48} className={`mx-auto mb-4 ${file ? 'text-primary-500' : 'text-slate-400'}`} />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {file ? file.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-slate-500 mb-4 cursor-pointer">PDF up to 10MB</p>
                  
                  <input
                    type="file"
                    id="file-upload"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <label 
                    htmlFor="file-upload"
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    Select File
                  </label>
                </div>
                
                <button
                  type="submit"
                  disabled={loading || !file}
                  className="mt-6 w-full flex items-center justify-center py-3 px-4 rounded-xl shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <><Loader2 className="animate-spin mr-2" size={18} /> Processing...</> : 'Analyze Resume'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleAnalyzeQuery}>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Enter your topic or query
                  </label>
                  <textarea
                    rows={6}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full text-sm border-slate-300 dark:border-dark-border dark:bg-dark-bg dark:text-white rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none shadow-sm"
                    placeholder="E.g., Explain Quantum Computing in simple terms..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading || !query}
                  className="mt-6 w-full flex items-center justify-center py-3 px-4 rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <><Loader2 className="animate-spin mr-2" size={18} /> Analyzing...</> : 'Analyze Query'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 bg-slate-100/50 dark:bg-dark-card/30 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800"
              >
                <div className="w-16 h-16 bg-white dark:bg-dark-bg shadow-sm rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">Awaiting Analysis</h3>
                <p className="text-slate-500 text-sm max-w-xs">Results will appear here once our AI generates intelligent insights for you.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-200 dark:border-dark-border shadow-sm"
              >
                <div className="animate-pulse space-y-6">
                  <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-4/6"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                     <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                  </div>
                </div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-dark-card rounded-3xl p-8 border border-slate-200 dark:border-dark-border shadow-sm"
              >
                <div className="flex items-center space-x-2 text-green-600 dark:text-green-400 mb-6 bg-green-50 dark:bg-green-900/20 w-max px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle size={16} />
                  <span>Analysis Complete</span>
                </div>

                {type === 'resume' ? (
                  <div>
                    <div className="mb-8 flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <div>
                        <h4 className="text-slate-500 text-sm font-medium mb-1">ATS Score</h4>
                        <div className="text-4xl font-extrabold text-slate-900 dark:text-white">
                          {result.score || result.Score || 0}<span className="text-xl text-slate-400">/100</span>
                        </div>
                      </div>
                      <div className="w-16 h-16 rounded-full border-4 border-primary-500 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold">
                        {result.score || result.Score || 0}%
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Key Strengths</h3>
                        <ul className="space-y-2">
                          {(result.strengths || []).map((strength, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-green-500 mr-2 mt-1">•</span>
                              <span className="text-slate-700 dark:text-slate-300">{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Areas for Improvement</h3>
                        <ul className="space-y-2">
                          {(result.improvements || []).map((imp, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-orange-500 mr-2 mt-1">•</span>
                              <span className="text-slate-700 dark:text-slate-300">{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Summary</h3>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                      {result.summary}
                    </p>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Key Takeaways</h4>
                        <ul className="space-y-2">
                          {(result.keyPoints || []).map((point, i) => (
                            <li key={i} className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/10 rounded-xl text-blue-900 dark:text-blue-100">
                              <span className="font-bold mr-2">{i+1}.</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
                
                {result.rawOutput && (
                   <div className="mt-8 pt-6 border-t border-slate-200 dark:border-dark-border">
                      <h4 className="text-sm font-bold text-slate-500 mb-2">Raw AI Output</h4>
                      <pre className="text-xs text-slate-400 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl overflow-x-auto">
                        {result.rawOutput}
                      </pre>
                   </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Analyze;
