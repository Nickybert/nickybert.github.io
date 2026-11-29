import { ArrowLeft } from 'lucide-react';
import type { Route } from '../lib/router';
import { formatPostDate, getPost } from '../lib/blog';
import { renderMarkdown } from '../lib/markdown';
import ShareButtons from '../components/ShareButtons';

interface BlogPostProps {
  slug: string;
  navigate: (route: Route) => void;
}

const BlogPost = ({ slug, navigate }: BlogPostProps) => {
  const post = getPost(slug);

  if (!post) {
    return (
      <section className="relative w-full section-light py-[4vh] lg:py-[5vh] z-40 transition-colors duration-300 scroll-mt-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw]">
          <h2 className="text-[clamp(24px,2.6vw,36px)] font-semibold text-foreground mb-4">
            Post not found
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-8">
            That post doesn&apos;t exist any more, or the link is out of date.
          </p>
          <button
            onClick={() => navigate({ view: 'blog' })}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-[#e0a35e] transition-colors"
          >
            <ArrowLeft size={16} /> All Thought Nuggets
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full section-light py-[4vh] lg:py-[5vh] z-40 transition-colors duration-300 scroll-mt-24">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-[6vw]">
        <button
          onClick={() => navigate({ view: 'blog' })}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-[#e0a35e] transition-colors mb-8"
        >
          <ArrowLeft size={16} /> All Thought Nuggets
        </button>
        <div className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-[#e0a35e] mb-3">
          {formatPostDate(post.date)}
          {post.tags.length > 0 && ` · ${post.tags.join(' · ')}`}
        </div>
        <h1 className="font-serif text-[clamp(28px,3vw,42px)] font-semibold text-foreground leading-tight mb-8">
          {post.title}
        </h1>
        {post.image && (
          <figure className="mb-8">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full aspect-[16/9] object-cover rounded-lg"
            />
            {post.image_credit && (
              <figcaption className="text-[12px] text-muted-foreground mt-2">
                Photo: {post.image_credit}
              </figcaption>
            )}
          </figure>
        )}
        <div>{renderMarkdown(post.body)}</div>
        <div className="mt-10 pt-6 border-t border-foreground/10">
          <p className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-muted-foreground mb-3">
            Share this post
          </p>
          <ShareButtons title={post.title} url={window.location.href} />
          <button
            onClick={() => navigate({ view: 'blog' })}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-[#e0a35e] transition-colors mt-6"
          >
            <ArrowLeft size={16} /> All Thought Nuggets
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogPost;
