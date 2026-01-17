
import React, { useState } from 'react';
import { GeneratedPost, Platform } from '../types';
import { generatePostImage } from '../services/geminiService';

interface PostCardProps {
  post: GeneratedPost;
}

const getPlatformIcon = (platform: Platform) => {
  switch (platform) {
    case 'Instagram': return <i className="fab fa-instagram text-pink-500 text-xl"></i>;
    case 'Twitter': return <i className="fab fa-x-twitter text-slate-900 text-xl"></i>;
    case 'LinkedIn': return <i className="fab fa-linkedin text-blue-700 text-xl"></i>;
    case 'Facebook': return <i className="fab fa-facebook text-blue-600 text-xl"></i>;
    case 'TikTok': return <i className="fab fa-tiktok text-black text-xl"></i>;
    default: return null;
  }
};

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [copied, setCopied] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [generatingImage, setGeneratingImage] = useState(false);

  const handleCopy = () => {
    const textToCopy = `${post.content}\n\n${post.hashtags.map(h => `#${h.replace(/^#/, '')}`).join(' ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateImage = async () => {
    setGeneratingImage(true);
    const url = await generatePostImage(post.imagePrompt);
    setImageUrl(url);
    setGeneratingImage(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
      <div className="p-5 flex items-center justify-between border-b border-slate-50 bg-slate-50/50">
        <div className="flex items-center gap-3">
          {getPlatformIcon(post.platform)}
          <span className="font-semibold text-slate-800">{post.platform}</span>
        </div>
        <button 
          onClick={handleCopy}
          className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
        >
          {copied ? (
            <><i className="fas fa-check text-green-500"></i> Copied</>
          ) : (
            <><i className="far fa-copy"></i> Copy Text</>
          )}
        </button>
      </div>

      <div className="p-5 flex-grow">
        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap mb-4 text-sm md:text-base">
          {post.content}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {post.hashtags.map((tag, idx) => (
            <span key={idx} className="text-blue-600 text-xs font-medium px-2 py-1 bg-blue-50 rounded-md">
              #{tag.replace(/^#/, '')}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-3">AI Visual Suggestion</p>
          <p className="text-xs text-slate-500 italic mb-4 line-clamp-2">"{post.imagePrompt}"</p>
          
          {imageUrl ? (
            <div className="relative group rounded-xl overflow-hidden aspect-square">
              <img src={imageUrl} alt="AI Generated Visual" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <button 
                onClick={() => setImageUrl(null)}
                className="absolute top-2 right-2 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          ) : (
            <button 
              onClick={handleGenerateImage}
              disabled={generatingImage}
              className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 border-2 border-dashed transition-all ${
                generatingImage 
                ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-white border-indigo-100 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200'
              }`}
            >
              {generatingImage ? (
                <><i className="fas fa-circle-notch fa-spin"></i> Generating Visual...</>
              ) : (
                <><i className="fas fa-wand-magic-sparkles"></i> Generate AI Image</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
