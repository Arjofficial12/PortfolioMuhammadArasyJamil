import React from 'react';
import { ArrowUpRight, Calendar, Clock, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-32 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
           <div>
             <span className="text-blue-500 font-bold tracking-wider text-xs mb-2 uppercase block">Insights</span>
             <h2 className="text-4xl font-bold text-white mt-2">Latest Thoughts</h2>
           </div>
           <a href="#" className="text-white font-medium hover:text-blue-500 flex items-center gap-2 transition-colors border-b border-white/20 pb-1 hover:border-blue-500">
             Read all articles <ChevronRight size={16} />
           </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
                <article key={post.id} className="group cursor-pointer flex flex-col h-full spotlight-card rounded-3xl overflow-hidden glass-panel border-0">
                    <div className="relative overflow-hidden aspect-[4/3] bg-slate-900">
                         {/* Placeholder Gradients */}
                         <div className={`absolute inset-0 transition-transform duration-700 group-hover:scale-110 ${
                             post.category.includes('Finance') ? 'bg-gradient-to-br from-blue-900 to-slate-900' :
                             post.category.includes('AI') ? 'bg-gradient-to-br from-purple-900 to-slate-900' :
                             'bg-gradient-to-br from-emerald-900 to-slate-900'
                         }`}></div>
                         
                         <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/10 uppercase tracking-wide">
                            {post.category}
                         </div>
                    </div>
                    
                    <div className="p-8 flex flex-col flex-grow">
                        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 font-mono">
                            <span className="flex items-center gap-1.5"><Calendar size={12} /> {post.date}</span>
                            <span className="flex items-center gap-1.5"><Clock size={12} /> {post.readTime}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                            {post.title}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                            {post.excerpt}
                        </p>
                        <div className="text-white font-medium text-sm flex items-center gap-2 mt-auto group-hover:translate-x-2 transition-transform">
                            Read Article <ArrowUpRight size={14} className="text-blue-500" />
                        </div>
                    </div>
                </article>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;