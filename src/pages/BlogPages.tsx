import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Search, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import { useReadingProgress, useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const BlogsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BLOG_POSTS;
    return BLOG_POSTS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q)
    );
  }, [query]);

  const revealRef = useRevealGroup([filtered.length]);
  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Health Education Blog"
        description="Evidence-based diabetes nutrition, CGM technology, retinal screening, kidney protection, and foot care guides from Dr. Mohan's Diabetes Specialities Centre."
        path="/blog"
      />
      <PageHero
        kicker="Patient Education"
        title="Diabetes Knowledge & Wellness Blog"
        subtitle="Clinical articles authored by our diabetologists, ophthalmologists, podiatrists, and registered dietitians."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-14 sm:py-16 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-md relative">
            <Search className="w-4 h-4 text-[#66758A] absolute left-3.5 top-3" aria-hidden="true" />
            <label htmlFor="blog-search" className="sr-only">
              Search health articles
            </label>
            <input
              id="blog-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles (e.g., CGM, Kidney, Retinopathy, Fruits)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-white focus:border-[#123B8C]"
            />
          </div>

          {lead && (
            <Link
              to={`/blog/${lead.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] hover:border-[#123B8C] transition-colors grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-6 aspect-[16/10] bg-[#EEF4FC] overflow-hidden">
                <SafeImage
                  src={lead.image}
                  alt={lead.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#66758A] mb-3">
                    <span className="font-semibold text-[#D6AD45]">Featured Article</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.readTime}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#15243B] group-hover:text-[#123B8C]">
                    {lead.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#66758A] leading-relaxed">
                    {lead.excerpt}
                  </p>
                </div>
                <span className="mt-6 text-sm font-semibold text-[#123B8C]">Read Full Guide →</span>
              </div>
            </Link>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-reveal
                className="group bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] hover:border-[#123B8C] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#EEF4FC] overflow-hidden">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#66758A] mb-2">
                      <span>{post.categories[0]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#15243B] group-hover:text-[#123B8C]">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#66758A] mt-2 line-clamp-3">{post.excerpt}</p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#123B8C]">Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((b) => b.slug === slug) || BLOG_POSTS[0];
  const [copied, setCopied] = useState(false);
  const { barRef, articleRef } = useReadingProgress();

  const related = BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <SeoHead
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          publisher: {
            '@type': 'MedicalOrganization',
            name: "Dr. Mohan's Diabetes Specialities Centre",
          },
        }}
      />

      {/* ScrollTrigger Reading Progress Bar */}
      <div className="fixed top-[60px] inset-x-0 z-30 h-1 bg-[#E3E9F2]/50 pointer-events-none">
        <div ref={barRef} className="h-full bg-[#D6AD45]" />
      </div>

      <PageHero
        kicker={`${post.categories[0]} · ${post.readTime}`}
        title={post.title}
        breadcrumbs={[{ label: 'Blog', path: '/blog' }, { label: post.title }]}
      />

      <article ref={articleRef} className="py-14 sm:py-16 bg-[#FCFBF8]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B8C] hover:underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E3E9F2] bg-white text-xs font-semibold text-[#15243B] hover:border-[#123B8C]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share Article'}</span>
            </button>
          </div>

          {post.image && (
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E3E9F2] bg-[#EEF4FC]">
              <SafeImage src={post.image} alt={post.title} loading="eager" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E3E9F2] space-y-5 text-base text-[#15243B]/90 leading-[1.8]">
            {post.content.split('\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="bg-[#09265F] text-white rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8CD83]">
                Clinical Consultation
              </p>
              <h2 className="text-lg font-bold mt-1">Have questions about this topic?</h2>
            </div>
            <Link
              to="/book-appointment"
              className="px-5 py-3 rounded-xl bg-[#D6AD45] text-[#09265F] text-sm font-bold hover:bg-[#E8CD83] shrink-0"
            >
              Consult a Specialist
            </Link>
          </div>

          <div className="pt-6 border-t border-[#E3E9F2]">
            <h2 className="text-xl font-bold text-[#15243B] mb-5">Related Health Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="bg-white rounded-xl p-4 border border-[#E3E9F2] hover:border-[#123B8C]"
                >
                  <p className="text-xs text-[#66758A] mb-1">{r.readTime}</p>
                  <h3 className="text-sm font-bold text-[#15243B] line-clamp-2">{r.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
