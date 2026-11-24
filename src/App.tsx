import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from './lib/firebase';
import {
  BlogCategory,
  BlogPost,
  COMPANY_INFO,
  MEDIA_ASSETS,
  NavPage,
  STARTER_BLOG_POSTS,
} from './data/companyData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SafeImage } from './components/SafeImage';
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { CompanyGrowthView } from './views/CompanyGrowthView';
import { BlogView } from './views/BlogView';
import { ContactView } from './views/ContactView';
import { AdminView } from './views/AdminView';

function parseHashPage(): NavPage {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'home' ||
    hash === 'products' ||
    hash === 'company' ||
    hash === 'blog' ||
    hash === 'contact' ||
    hash === 'admin'
  ) {
    return hash;
  }
  return 'home';
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<NavPage>(() => parseHashPage());
  const [contactPreset, setContactPreset] = useState<string | undefined>(undefined);
  const [firestorePosts, setFirestorePosts] = useState<BlogPost[] | null>(null);
  const [postsLoading, setPostsLoading] = useState(true);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Close article reader modal on Escape
  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  // Public published blog posts listener (strictly filtered by published == true)
  useEffect(() => {
    const q = query(collection(db, 'blog_posts'), where('published', '==', true));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const loaded: BlogPost[] = snap.docs.map((d) => {
          const data = d.data();
          const createdMs = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now();
          const updatedMs = data.updatedAt?.toMillis ? data.updatedAt.toMillis() : createdMs;
          return {
            id: d.id,
            title: String(data.title || ''),
            slug: String(data.slug || ''),
            category: (data.category as BlogCategory) || 'Company News',
            excerpt: String(data.excerpt || ''),
            content: String(data.content || ''),
            coverImage: String(data.coverImage || MEDIA_ASSETS[0].path),
            authorName: String(data.authorName || COMPANY_INFO.ceo),
            published: Boolean(data.published),
            createdAtMs: createdMs,
            updatedAtMs: updatedMs,
          };
        });
        loaded.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setFirestorePosts(loaded);
        setPostsLoading(false);
      },
      (err) => {
        setPostsLoading(false);
        handleFirestoreError(err, OperationType.LIST, 'blog_posts');
      }
    );
    return () => unsub();
  }, []);

  const visiblePosts: BlogPost[] =
    firestorePosts && firestorePosts.length > 0
      ? firestorePosts
      : STARTER_BLOG_POSTS.map((post, idx) => ({
          ...post,
          id: `starter-${idx + 1}`,
        }));

  const handleNavigate = (page: NavPage, preset?: string) => {
    if (preset) {
      setContactPreset(preset);
    }
    setCurrentPage(page);
    window.location.hash = `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E2923]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            posts={visiblePosts}
            onNavigate={handleNavigate}
            onOpenPost={setActivePost}
          />
        )}
        {currentPage === 'products' && <ProductsView onNavigate={handleNavigate} />}
        {currentPage === 'company' && <CompanyGrowthView onNavigate={handleNavigate} />}
        {currentPage === 'blog' && (
          <BlogView
            posts={visiblePosts}
            loading={postsLoading}
            onOpenPost={setActivePost}
          />
        )}
        {currentPage === 'contact' && <ContactView presetTopic={contactPreset} />}
        {currentPage === 'admin' && <AdminView />}
      </main>

      <Footer onNavigate={(p) => handleNavigate(p)} />

      {/* Accessible Full-Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActivePost(null)}
        >
          <article
            className="bg-white border border-[#E4E0D5] rounded-2xl max-w-3xl w-full my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full bg-[#F3F1EA] relative">
              <SafeImage
                src={activePost.coverImage}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#1E2923] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-5">
              <div className="text-xs text-[#526058]">
                <span>{activePost.category}</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {new Date(activePost.createdAtMs).toLocaleDateString('en-NG', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span aria-hidden="true"> · </span>
                <span>By {activePost.authorName}</span>
              </div>

              <h2
                id="article-modal-title"
                className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923] leading-tight"
              >
                {activePost.title}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#1E2923]/90 leading-relaxed whitespace-pre-line max-w-prose">
                {activePost.content}
              </div>

              <div className="pt-6 border-t border-[#E4E0D5] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    handleNavigate('contact', 'Bulk Feed Order');
                  }}
                  className="px-5 py-2.5 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer"
                >
                  Contact Betara Muhammad Enterprises
                </button>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-4 py-2.5 bg-[#F3F1EA] text-[#1E2923] text-sm font-medium rounded-lg hover:bg-[#E4E0D5] cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
