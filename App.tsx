
import React, { useState } from 'react';
import { Platform, PostRequest, GeneratedPost, Tone } from './types';
import { generateSocialPosts } from './services/geminiService';
import PostCard from './components/PostCard';

const PLATFORMS: Platform[] = ['Instagram', 'Twitter', 'LinkedIn', 'Facebook', 'TikTok'];
const TONES: Tone[] = [
  Tone.PROFESSIONAL,
  Tone.HUMOROUS,
  Tone.ENTHUSIASTIC,
  Tone.MINIMALIST,
  Tone.LUXURY,
  Tone.URGENT
];

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedPost[]>([]);
  const [form, setForm] = useState<PostRequest>({
    productName: '',
    description: '',
    tone: Tone.ENTHUSIASTIC,
    platforms: ['Instagram', 'Twitter', 'LinkedIn'],
    targetAudience: ''
  });

  const handleTogglePlatform = (platform: Platform) => {
    setForm(prev => {
      const exists = prev.platforms.includes(platform);
      if (exists) {
        return { ...prev, platforms: prev.platforms.filter(p => p !== platform) };
      } else {
        return { ...prev, platforms: [...prev.platforms, platform] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.productName || !form.description || form.platforms.length === 0) return;

    setLoading(true);
    setResults([]);
    try {
      const posts = await generateSocialPosts(form);
      setResults(posts);
    } catch (error) {
      console.error("Generation failed", error);
      alert("Something went wrong while generating posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-rocket text-white"></i>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              SocialCraft AI
            </h1>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition-colors">How it works</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Examples</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i className="fas fa-sliders text-indigo-500"></i>
              Post Configuration
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
                <input
                  type="text"
                  placeholder="e.g. ZenDesk Laptop Stand"
                  value={form.productName}
                  onChange={e => setForm({...form, productName: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Target Audience</label>
                <input
                  type="text"
                  placeholder="e.g. Remote workers, Developers"
                  value={form.targetAudience}
                  onChange={e => setForm({...form, targetAudience: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Product Description</label>
                <textarea
                  rows={4}
                  placeholder="What makes your product special? Mention key benefits and features..."
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Brand Tone</label>
                <div className="grid grid-cols-2 gap-2">
                  {TONES.map(tone => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setForm({...form, tone})}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                        form.tone === tone 
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-100'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Platforms</label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map(platform => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => handleTogglePlatform(platform)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center gap-2 ${
                        form.platforms.includes(platform)
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {platform}
                      {form.platforms.includes(platform) && <i className="fas fa-check text-[10px]"></i>}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 ${
                  loading 
                  ? 'bg-indigo-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0'
                }`}
              >
                {loading ? (
                  <><i className="fas fa-circle-notch fa-spin"></i> Generating Strategy...</>
                ) : (
                  <><i className="fas fa-wand-sparkles"></i> Create Content</>
                )}
              </button>
            </form>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl text-white shadow-xl">
            <h3 className="font-bold mb-2">Expert Tip 💡</h3>
            <p className="text-indigo-100 text-sm leading-relaxed">
              Specific details convert better! Instead of saying "good quality," mention the materials or real-world problems it solves.
            </p>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-8">
          {results.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-slate-800">Generated Posts</h2>
                <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  {results.length} Variations
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((post, index) => (
                  <PostCard key={index} post={post} />
                ))}
              </div>
            </div>
          ) : !loading ? (
            <div className="bg-white rounded-3xl border border-slate-200 border-dashed h-[600px] flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-paper-plane text-slate-300 text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">Ready to launch?</h3>
              <p className="text-slate-500 max-w-sm">
                Fill out the form on the left to generate customized social media content for your product.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-brain text-indigo-500 fa-pulse"></i>
                </div>
                <h2 className="text-2xl font-bold text-slate-800">AI is crafting your posts...</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-slate-100 overflow-hidden">
                    <div className="h-16 bg-slate-50 border-b border-slate-100"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                      <div className="h-24 bg-slate-50 rounded-xl"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Sticky CTA (Optional, for better UX) */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] max-w-sm">
        {results.length > 0 && (
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl shadow-2xl font-bold flex items-center justify-center gap-2"
          >
            <i className="fas fa-arrow-up"></i>
            Edit Campaign
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
