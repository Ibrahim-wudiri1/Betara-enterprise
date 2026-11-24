import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BlogCategory, BlogPost } from '../data/companyData';
import { SafeImage } from '../components/SafeImage';
import { NewsletterSignup } from '../components/NewsletterSignup';

interface BlogViewProps {
  posts: BlogPost[];
  loading: boolean;
  onOpenPost: (post: BlogPost) => void;
}

const CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Harvest Sourcing',
  'Livestock Feed',
  'Company News',
  'Expansion',
];

export function BlogView({ posts, loading, onOpenPost }: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
          Field Journal &amp; Company Updates
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E2923] tracking-tight">
          News From Biu, Borno South &amp; Our Supply Network
        </h1>
        <p className="text-base sm:text-lg text-[#526058] leading-relaxed">
          Stories on post-harvest residue sourcing, livestock feeding practices, warehouse inventory milestones, and our expansion across North-East Nigeria.
        </p>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4E0D5]">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F1EA] rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-[#1E2923] shadow-sm'
                  : 'text-[#526058] hover:text-[#1E2923]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-[#526058] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search updates..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] placeholder:text-[#526058]/70 focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
          />
        </div>
      </div>

      {/* Article Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden animate-pulse"
            >
              <div className="aspect-[4/3] bg-[#F3F1EA]" />
              <div className="p-6 space-y-3">
                <div className="h-3 w-28 bg-[#F3F1EA] rounded" />
                <div className="h-5 w-full bg-[#F3F1EA] rounded" />
                <div className="h-4 w-5/6 bg-[#F3F1EA] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-10 text-center space-y-3">
          <p className="font-display font-semibold text-lg text-[#1E2923]">
            No matching articles found
          </p>
          <p className="text-sm text-[#526058]">
            Try selecting another category or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-sm font-semibold text-[#0D5C2E] bg-[#F3F1EA] rounded-lg hover:bg-[#E4E0D5] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EA]">
                  <SafeImage
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs text-[#526058]">
                    <span>{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {new Date(post.createdAtMs).toLocaleDateString('en-NG', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#1E2923] leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#526058] leading-relaxed">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#E4E0D5]/70">
                <span className="text-xs text-[#526058]">{post.authorName}</span>
                <button
                  type="button"
                  onClick={() => onOpenPost(post)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] cursor-pointer"
                >
                  <span>Read more</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Embedded Blog Newsletter Signup */}
      <section className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-2">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Newsletter Signup
          </p>
          <h2 className="font-display font-bold text-2xl text-[#1E2923]">
            Stay Informed on Seasonal Stock &amp; Expansion
          </h2>
          <p className="text-sm text-[#526058] leading-relaxed">
            Subscribe to receive notices when fresh sorghum stalks, groundnut hay, and cowpea husks arrive at our Biu warehouse.
          </p>
        </div>
        <div className="lg:col-span-7">
          <NewsletterSignup source="blog" />
        </div>
      </section>
    </div>
  );
}
