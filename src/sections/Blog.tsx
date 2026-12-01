import type { Route } from '../lib/router';
import { blogPosts, formatPostDate } from '../lib/blog';
import KofiButton from '../components/KofiButton';
import ShareButtons from '../components/ShareButtons';

interface BlogProps {
  navigate: (route: Route) => void;
}

const Blog = ({ navigate }: BlogProps) => {
  return (
    <section
      id="blog"
      className="relative w-full section-light pt-[9vh] lg:pt-[11vh] pb-[4vh] lg:pb-[5vh] z-40 transition-colors duration-300 scroll-mt-24"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw]">
        <div className="section-label">Blog</div>
        <h2 className="text-[clamp(24px,2.6vw,36px)] font-semibold text-foreground mb-4 transition-colors duration-300">
          Thought Nuggets
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-8 max-w-2xl">
          My philosophical and academic reflections on contentious politics, political
          participation, digital platforms, emerging technologies and Africa.
        </p>
        {blogPosts.length === 0 ? (
          <p className="text-muted-foreground">No posts yet — check back soon.</p>
        ) : (
          <div className="space-y-4">
            {blogPosts.map((post) => {
              const postUrl = `${window.location.origin}/blog/${post.slug}`;
              return (
                <article key={post.slug} className="card-base card-link group">
                  <button
                    onClick={() => navigate({ view: 'post', slug: post.slug })}
                    className="block w-full text-left"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                      {post.image && (
                        <img
                          src={post.image}
                          alt=""
                          loading="lazy"
                          className="w-full sm:w-44 md:w-52 shrink-0 aspect-[16/9] sm:aspect-[4/3] object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-[#e0a35e]">
                            {formatPostDate(post.date)}
                          </span>
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-muted-foreground transition-colors duration-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-[18px] font-semibold text-foreground group-hover:text-[#e0a35e] transition-colors duration-300 mb-1">
                          {post.title}
                        </h3>
                        {post.summary && (
                          <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">
                            {post.summary}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                  <div className="mt-4 pt-4 border-t border-foreground/10">
                    <ShareButtons compact title={post.title} url={postUrl} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <div className="mt-10 flex justify-center">
          <KofiButton />
        </div>
      </div>
    </section>
  );
};

export default Blog;
