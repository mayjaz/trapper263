
import React from 'react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { BLOG_POSTS } from '../constants';
import type { BlogPost } from '../types';

const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <div className="bg-brand-secondary border border-brand-accent group overflow-hidden">
    <div className="overflow-hidden">
        <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-6">
      <p className="text-sm text-brand-primary uppercase tracking-widest">{post.date}</p>
      <h3 className="mt-2 text-2xl font-bold text-white hover:text-brand-primary transition-colors">
        {post.title}
      </h3>
      <p className="mt-4 text-gray-400">{post.excerpt}</p>
      <div className="mt-6 text-brand-primary font-bold uppercase tracking-wider text-sm">Read Full Post &rarr;</div>
    </div>
  </div>
);

const JournalPage: React.FC = () => {
  return (
    <PageWrapper className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tighter">
          The Productive Hustle Journal
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
          Field notes on digital entrepreneurship, economic empowerment, and the systems behind the style.
        </p>
      </header>
      
      {/* This would be a single post page in a real app, but for this demo, clicking a card does nothing */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map(post => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </PageWrapper>
  );
};

export default JournalPage;
