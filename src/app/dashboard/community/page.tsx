'use client';
import React, { useState, useEffect } from 'react';
import { useLanguageStore } from '@/store/languageStore';
import { useUIStore } from '@/store/uiStore';
import { Users, Search, MessageCircle, Heart, Share2, Award, TrendingUp, ChevronRight, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/components/ui/Toast';

export default function CommunityPage() {
  const { t } = useLanguageStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';
  const { user } = useAuthStore();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [discussions, setDiscussions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState<string | null>(null);
  const toast = useToast();

  const fetchPosts = async () => {
    try {
      const res = await api.get('/community');
      if (res.data?.data) {
        setDiscussions(res.data.data);
      }
    } catch (error) {
      toast.error('Failed to load posts');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: '' });

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;
    
    setIsSubmitting(true);
    try {
      const tagsArray = newPost.tags.split(',').map(t => t.trim()).filter(Boolean);
      await api.post('/community', {
        title: newPost.title,
        content: newPost.content,
        tags: tagsArray
      });
      toast.success('Post created successfully!');
      setIsModalOpen(false);
      setNewPost({ title: '', content: '', tags: '' });
      fetchPosts();
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const res = await api.post(`/community/${postId}/like`);
      if (res.data?.success) {
        setDiscussions(prev => prev.map(p => {
          if (p._id === postId) {
            return { ...p, likes: res.data.data.likes, likedBy: res.data.data.likedBy };
          }
          return p;
        }));
      }
    } catch (error) {
      toast.error('Failed to toggle like');
    }
  };

  const handleCommentSubmit = async (postId: string) => {
    if (!commentText.trim()) return;
    
    setIsCommenting(postId);
    try {
      const res = await api.post(`/community/${postId}/comment`, { content: commentText });
      if (res.data?.success) {
        setDiscussions(prev => prev.map(p => {
          if (p._id === postId) {
            const comments = p.comments ? [...p.comments, res.data.data] : [res.data.data];
            return { ...p, replies: res.data.replies, comments };
          }
          return p;
        }));
        setCommentText('');
      }
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setIsCommenting(null);
    }
  };

  const experts = [
    { name: 'Dr. Anita Desai', specialty: 'Pest Management', rating: '4.9', cases: 1200 },
    { name: 'Vikram Singh', specialty: 'Organic Farming', rating: '4.8', cases: 850 },
    { name: 'Dr. M. Sharma', specialty: 'Soil Health', rating: '5.0', cases: 2100 },
  ];

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          <Users size={28} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-2">👨‍🌾 Farmer Community</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Connect, ask questions, and share knowledge with fellow farmers and experts.</p>
      </div>

      {/* New Post CTA */}
      <div className="flex justify-end mb-6">
        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center gap-2 px-6">
          <MessageCircle size={18} /> New Post
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { 
            icon: '👨‍🌾', 
            label: 'Active Farmers', 
            value: '24,800+', 
            color: isDark 
              ? 'from-green-950/20 to-emerald-950/20 border-green-900/30' 
              : 'from-green-50 to-emerald-50 border-green-100' 
          },
          { 
            icon: '💬', 
            label: 'Discussions', 
            value: `${discussions.length + 156}`, 
            color: isDark 
              ? 'from-blue-950/20 to-cyan-950/20 border-blue-900/30' 
              : 'from-blue-50 to-cyan-50 border-blue-100' 
          },
          { 
            icon: '✅', 
            label: 'Answered', 
            value: '8,200+', 
            color: isDark 
              ? 'from-purple-950/20 to-violet-950/20 border-purple-900/30' 
              : 'from-purple-50 to-violet-50 border-purple-100' 
          },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl p-4 border bg-gradient-to-br ${stat.color} text-center`}>
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Search */}
          <div className="glass-card p-4 flex justify-between items-center gap-4">
            <h2 className="font-bold text-lg hidden sm:block" style={{ color: 'var(--text-primary)' }}>Community Feed</h2>
            <div className="relative w-full sm:w-72 ml-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search topics or posts..."
                className="input-field pl-9 rounded-full"
              />
            </div>
          </div>

          {/* Feed */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="animate-spin text-green-600" size={32} />
              </div>
            ) : discussions.length === 0 ? (
              <div className="text-center py-12 glass-card">
                <div className="text-5xl mb-3">💬</div>
                <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>No discussions yet.</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Be the first to start a conversation!</p>
              </div>
            ) : (
              discussions.map((post) => (
                <div key={post._id} className={`glass-card p-5 transition-all hover:shadow-md ${post.isExpert ? 'border-l-4 border-l-blue-500' : ''}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl overflow-hidden flex-shrink-0 ${isDark ? 'bg-green-900/20' : 'bg-green-50'}`}>
                        {post.author?.avatar ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={post.author.avatar} alt={post.author.name} className="object-cover w-full h-full" />
                        ) : (
                          post.author?.role === 'Farmer' ? '👨🏽‍🌾' : '👩🏽‍🔬'
                        )}
                      </div>
                      <div>
                        <div className="font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                          {post.author?.name || 'Unknown User'}
                          {post.isExpert && <Award size={14} className="text-blue-500" />}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {post.author?.role || 'User'} • {new Date(post.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{post.title}</h3>
                  <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{post.content}</p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag: string) => (
                        <span key={tag} className="px-2 py-1 text-xs rounded-md font-medium" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)', color: 'var(--text-secondary)' }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-6 pt-3 border-t text-sm font-medium" style={{ borderColor: 'var(--bg-border)', color: 'var(--text-muted)' }}>
                    <button
                      onClick={() => handleLike(post._id)}
                      className={`flex items-center gap-1.5 transition-colors ${post.likedBy?.includes(user?._id) ? 'text-red-500 hover:text-red-600' : 'hover:text-red-500'}`}
                    >
                      <Heart size={16} className={post.likedBy?.includes(user?._id) ? 'fill-current' : ''} /> {post.likes || 0}
                    </button>
                    <button
                      onClick={() => setExpandedPostId(expandedPostId === post._id ? null : post._id)}
                      className={`flex items-center gap-1.5 transition-colors ${expandedPostId === post._id ? 'text-blue-600' : 'hover:text-blue-600'}`}
                    >
                      <MessageCircle size={16} /> {post.replies || 0} Replies
                    </button>
                    <button className="flex items-center gap-1.5 hover:opacity-80 transition-opacity ml-auto">
                      <Share2 size={16} /> Share
                    </button>
                  </div>

                  {/* Expandable Comments Section */}
                  {expandedPostId === post._id && (
                    <div className="mt-4 pt-4 space-y-4 animate-in fade-in slide-in-from-top-2" style={{ borderTop: '1px solid var(--bg-border)' }}>
                      {post.comments && post.comments.length > 0 ? (
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        post.comments.map((comment: any) => (
                          <div key={comment._id} className="flex gap-3">
                            <div className={`w-8 h-8 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center ${isDark ? 'bg-green-900/20' : 'bg-green-50'}`}>
                              {comment.author?.avatar ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img src={comment.author.avatar} alt="Avatar" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-sm">{comment.author?.role === 'Farmer' ? '👨🏽‍🌾' : '👩🏽‍🔬'}</div>
                              )}
                            </div>
                            <div className="flex-1 rounded-2xl rounded-tl-none p-3 text-sm" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                              <div className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{comment.author?.name || 'Unknown User'}</div>
                              <p style={{ color: 'var(--text-secondary)' }}>{comment.content}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-sm py-2" style={{ color: 'var(--text-muted)' }}>No replies yet. Be the first!</div>
                      )}

                      <div className="flex gap-3 items-center mt-2">
                        <div className={`w-8 h-8 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center ${isDark ? 'bg-green-900/20' : 'bg-green-50'}`}>
                          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                          {(user as any)?.avatar ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={(user as any).avatar} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-sm">👨🏽‍🌾</div>
                          )}
                        </div>
                        <div className="flex-1 relative">
                          <input
                            type="text"
                            placeholder="Write a reply..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') handleCommentSubmit(post._id); }}
                            className="input-field pl-4 pr-10 rounded-full text-sm"
                          />
                          <button
                            onClick={() => handleCommentSubmit(post._id)}
                            disabled={isCommenting === post._id || !commentText.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-green-600 hover:text-green-700 disabled:opacity-50 flex items-center justify-center p-1"
                          >
                            {isCommenting === post._id ? <Loader2 size={16} className="animate-spin" /> : <Share2 size={16} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:w-72 flex-shrink-0 space-y-5">
          {/* Top Experts */}
          <div className="glass-card p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Award size={18} className="text-blue-500" /> Top Experts
            </h3>
            <div className="space-y-4">
              {experts.map((expert, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: 'white' }}>
                    {expert.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{expert.name}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{expert.specialty}</div>
                  </div>
                  <div className="text-xs font-bold text-amber-500">⭐ {expert.rating}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="glass-card p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <TrendingUp size={18} className="text-green-500" /> Trending Topics
            </h3>
            <div className="space-y-2">
              {[
                { tag: 'Wheat Cultivation', count: 42 },
                { tag: 'Organic Farming', count: 38 },
                { tag: 'Pest Control', count: 31 },
                { tag: 'Irrigation Tips', count: 28 },
                { tag: 'Market Prices', count: 24 },
              ].map((topic) => (
                <button
                  key={topic.tag}
                  className="w-full flex items-center justify-between p-2 rounded-lg transition-colors text-left"
                  style={{ background: 'var(--bg-muted)' }}
                >
                  <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>#{topic.tag}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.1)', color: 'var(--color-primary)' }}>{topic.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <ChevronRight size={18} className="text-purple-500" /> Quick Actions
            </h3>
            <div className="space-y-2">
              {[
                { icon: '🌾', label: 'Ask About Crops' },
                { icon: '🐛', label: 'Report Pest Issue' },
                { icon: '💧', label: 'Irrigation Advice' },
                { icon: '📊', label: 'Share Market Info' },
              ].map((action) => (
                <button
                  key={action.label}
                  onClick={() => setIsModalOpen(true)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg text-sm font-medium transition-colors text-left"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-muted)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span>{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="rounded-2xl w-full max-w-lg p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200 border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--bg-border)' }}>
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-muted)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <X size={20} />
            </button>
            
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <MessageCircle className="text-green-600" /> Create New Post
            </h2>
            
            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>Title *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ask a question or share advice..." 
                  className="input-field w-full"
                  value={newPost.title}
                  onChange={e => setNewPost({...newPost, title: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>Content *</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Describe your issue or share your experience in detail..." 
                  className="input-field w-full resize-none"
                  value={newPost.content}
                  onChange={e => setNewPost({...newPost, content: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>Tags (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Wheat, Fertilizer, Pest Control (comma separated)" 
                  className="input-field w-full text-sm"
                  value={newPost.tags}
                  onChange={e => setNewPost({...newPost, tags: e.target.value})}
                />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 font-bold rounded-xl transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-muted)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary flex items-center gap-2"
                >
                  {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Share2 size={18} />}
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
