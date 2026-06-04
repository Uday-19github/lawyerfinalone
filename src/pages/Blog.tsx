import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageHeader } from './About';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { blogs, formatBlogDate } from '@/data/blogs';
import { ArrowRight, Clock } from 'lucide-react';

const Blog = () => (
  <Layout>
    <PageHeader
      eyebrow="Insights"
      title="Legal Blog"
      lead="Practical notes on courts, procedure and client rights from our chamber."
    />

    <section className="paper-section py-20">
      <div className="container max-w-5xl">
        <div className="grid gap-8 md:grid-cols-2">
          {blogs.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <article className="bg-card border border-border h-full flex flex-col p-8 hover:border-gold/50 transition-colors">
                <p className="font-display text-[10px] uppercase tracking-[0.2em] text-gold-deep mb-2">{post.category}</p>
                <h2 className="font-serif text-2xl lg:text-3xl leading-snug mb-3">
                  <Link to={`/blog/${post.slug}`} className="hover:text-gold-deep transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <GoldDivider className="!justify-start [&::before]:!hidden mb-4" />
                <p className="font-serif text-foreground/75 leading-relaxed flex-1 mb-6">{post.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-foreground/60 font-display uppercase tracking-[0.15em] mb-5">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-gold" />
                    {post.readMinutes} min read
                  </span>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] text-gold-deep hover:text-gold transition-colors"
                >
                  Read article
                  <ArrowRight size={14} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
