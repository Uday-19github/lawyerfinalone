import { Link, useParams, Navigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { getBlog, formatBlogDate } from '@/data/blogs';
import { ChevronRight, Clock } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? getBlog(slug) : undefined;
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <Layout>
      <section className="bg-ink text-cream py-16 lg:py-20 border-b border-gold/30">
        <div className="container max-w-3xl">
          <nav className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.18em] text-cream/60 mb-6">
            <Link to="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={12} />
            <Link to="/blog" className="hover:text-gold">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-gold line-clamp-1">{post.category}</span>
          </nav>
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold mb-3">{post.category}</p>
          <h1 className="font-serif text-4xl lg:text-5xl text-cream leading-tight">{post.title}</h1>
          <GoldDivider />
          <div className="flex flex-wrap items-center gap-4 font-display text-[10px] uppercase tracking-[0.18em] text-cream/60">
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span>{post.author}</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-gold" />
              {post.readMinutes} min read
            </span>
          </div>
        </div>
      </section>

      <section className="paper-section py-16">
        <div className="container max-w-3xl">
          <Reveal>
            <div className="space-y-6 font-serif text-lg text-foreground/80 leading-relaxed">
              {post.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <p className="mt-10 pt-8 border-t border-border text-sm font-serif italic text-foreground/60">
              This article is for general information only and does not constitute legal advice. For guidance on your matter,{' '}
              <Link to="/consultation" className="text-gold-deep hover:text-gold link-underline">
                book a consultation
              </Link>
              .
            </p>
            <Link
              to="/blog"
              className="inline-block mt-8 font-display text-[10px] uppercase tracking-[0.2em] text-gold-deep hover:text-gold transition-colors"
            >
              ← Back to all articles
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
