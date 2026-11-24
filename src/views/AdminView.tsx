import React, { useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { Download, LogIn, LogOut, Pencil, Plus, Sprout, Trash2 } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  SCHEMA_LIMITS,
} from '../lib/firebase';
import {
  BlogCategory,
  BlogPost,
  COMPANY_INFO,
  MEDIA_ASSETS,
  NewsletterSubscriber,
  STARTER_BLOG_POSTS,
} from '../data/companyData';
import { SafeImage } from '../components/SafeImage';

const BLOG_CATEGORIES: BlogCategory[] = [
  'Harvest Sourcing',
  'Livestock Feed',
  'Company News',
  'Expansion',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, SCHEMA_LIMITS.BLOG_SLUG_MAX);
}

export function AdminView() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'blog' | 'subscribers'>('blog');
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [subSearch, setSubSearch] = useState('');

  // Blog Editor State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [category, setCategory] = useState<BlogCategory>('Harvest Sourcing');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState(MEDIA_ASSETS[0].path);
  const [authorName, setAuthorName] = useState<string>(COMPANY_INFO.ceo);
  const [published, setPublished] = useState(true);
  const [savingPost, setSavingPost] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Confirm Delete Modal State
  const [deleteTarget, setDeleteTarget] = useState<{
    collection: 'blog_posts' | 'newsletter_subscribers';
    id: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const isAuthorizedAdmin = Boolean(
    user && user.email?.toLowerCase() === ADMIN_EMAIL && user.emailVerified
  );

  // Attach Admin Firestore Listeners ONLY when verified admin is authenticated
  useEffect(() => {
    if (!isAuthorizedAdmin) {
      setAllPosts([]);
      setSubscribers([]);
      return;
    }

    const unsubPosts = onSnapshot(
      collection(db, 'blog_posts'),
      (snap) => {
        const list: BlogPost[] = snap.docs.map((d) => {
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
            authorUid: String(data.authorUid || ''),
            published: Boolean(data.published),
            createdAtMs: createdMs,
            updatedAtMs: updatedMs,
          };
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllPosts(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'blog_posts');
      }
    );

    const unsubSubs = onSnapshot(
      collection(db, 'newsletter_subscribers'),
      (snap) => {
        const list: NewsletterSubscriber[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            email: String(data.email || ''),
            name: data.name ? String(data.name) : undefined,
            source: data.source === 'blog' ? 'blog' : 'footer',
            subscribedAtMs: data.subscribedAt?.toMillis
              ? data.subscribedAt.toMillis()
              : Date.now(),
          };
        });
        list.sort((a, b) => b.subscribedAtMs - a.subscribedAtMs);
        setSubscribers(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'newsletter_subscribers');
      }
    );

    return () => {
      unsubPosts();
      unsubSubs();
    };
  }, [isAuthorizedAdmin]);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google Sign-In could not be completed.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setSlugTouched(false);
    setCategory('Harvest Sourcing');
    setExcerpt('');
    setContent('');
    setCoverImage(MEDIA_ASSETS[0].path);
    setAuthorName(COMPANY_INFO.ceo);
    setPublished(true);
    setFormError('');
  };

  const startEdit = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setSlugTouched(true);
    setCategory(post.category);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setCoverImage(post.coverImage);
    setAuthorName(post.authorName);
    setPublished(post.published);
    setFormError('');
    setFormSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAuthorizedAdmin) return;

    const cleanTitle = title.trim();
    const cleanSlug = slugify(slug || cleanTitle);
    const cleanExcerpt = excerpt.trim();
    const cleanContent = content.trim();
    const cleanAuthor = authorName.trim() || COMPANY_INFO.ceo;

    if (cleanTitle.length < SCHEMA_LIMITS.BLOG_TITLE_MIN || cleanTitle.length > SCHEMA_LIMITS.BLOG_TITLE_MAX) {
      setFormError(`Title must be between ${SCHEMA_LIMITS.BLOG_TITLE_MIN} and ${SCHEMA_LIMITS.BLOG_TITLE_MAX} characters.`);
      return;
    }
    if (
      cleanSlug.length < SCHEMA_LIMITS.BLOG_SLUG_MIN ||
      cleanSlug.length > SCHEMA_LIMITS.BLOG_SLUG_MAX ||
      !SCHEMA_LIMITS.BLOG_SLUG_REGEX.test(cleanSlug)
    ) {
      setFormError('Slug must use lowercase letters, numbers, and hyphens only (min 3 characters).');
      return;
    }
    if (cleanExcerpt.length < SCHEMA_LIMITS.BLOG_EXCERPT_MIN || cleanExcerpt.length > SCHEMA_LIMITS.BLOG_EXCERPT_MAX) {
      setFormError(`Excerpt must be between ${SCHEMA_LIMITS.BLOG_EXCERPT_MIN} and ${SCHEMA_LIMITS.BLOG_EXCERPT_MAX} characters.`);
      return;
    }
    if (cleanContent.length < SCHEMA_LIMITS.BLOG_CONTENT_MIN || cleanContent.length > SCHEMA_LIMITS.BLOG_CONTENT_MAX) {
      setFormError(`Content must be between ${SCHEMA_LIMITS.BLOG_CONTENT_MIN} and ${SCHEMA_LIMITS.BLOG_CONTENT_MAX} characters.`);
      return;
    }

    setSavingPost(true);
    setFormError('');
    setFormSuccess('');

    try {
      if (editingId) {
        await updateDoc(doc(db, 'blog_posts', editingId), {
          title: cleanTitle,
          slug: cleanSlug,
          category,
          excerpt: cleanExcerpt,
          content: cleanContent,
          coverImage,
          authorName: cleanAuthor,
          published,
          updatedAt: serverTimestamp(),
        });
        setFormSuccess('Article updated.');
      } else {
        await addDoc(collection(db, 'blog_posts'), {
          title: cleanTitle,
          slug: cleanSlug,
          category,
          excerpt: cleanExcerpt,
          content: cleanContent,
          coverImage,
          authorName: cleanAuthor,
          authorUid: user.uid,
          published,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setFormSuccess('Article published to database.');
      }
      resetForm();
    } catch (err) {
      handleFirestoreError(
        err,
        editingId ? OperationType.UPDATE : OperationType.CREATE,
        editingId ? `blog_posts/${editingId}` : 'blog_posts'
      );
    } finally {
      setSavingPost(false);
    }
  };

  const handleSeedStarterPosts = async () => {
    if (!user || !isAuthorizedAdmin) return;
    setSeeding(true);
    try {
      for (const starter of STARTER_BLOG_POSTS) {
        await addDoc(collection(db, 'blog_posts'), {
          title: starter.title.slice(0, SCHEMA_LIMITS.BLOG_TITLE_MAX),
          slug: starter.slug.slice(0, SCHEMA_LIMITS.BLOG_SLUG_MAX),
          category: starter.category,
          excerpt: starter.excerpt.slice(0, SCHEMA_LIMITS.BLOG_EXCERPT_MAX),
          content: starter.content.slice(0, SCHEMA_LIMITS.BLOG_CONTENT_MAX),
          coverImage: starter.coverImage,
          authorName: starter.authorName,
          authorUid: user.uid,
          published: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setFormSuccess('4 starter articles saved to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'blog_posts');
    } finally {
      setSeeding(false);
    }
  };

  const handleTogglePublished = async (post: BlogPost) => {
    try {
      await updateDoc(doc(db, 'blog_posts', post.id), {
        published: !post.published,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `blog_posts/${post.id}`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const { collection: colName, id } = deleteTarget;
    try {
      await deleteDoc(doc(db, colName, id));
      if (colName === 'blog_posts' && editingId === id) {
        resetForm();
      }
      setDeleteTarget(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${colName}/${id}`);
    }
  };

  const filteredSubscribers = useMemo(() => {
    const q = subSearch.trim().toLowerCase();
    return subscribers.filter(
      (s) =>
        !q ||
        s.email.toLowerCase().includes(q) ||
        (s.name && s.name.toLowerCase().includes(q))
    );
  }, [subscribers, subSearch]);

  const uniqueSubscriberCount = useMemo(() => {
    return new Set(subscribers.map((s) => s.email.toLowerCase())).size;
  }, [subscribers]);

  const handleExportCsv = () => {
    const seen = new Set<string>();
    const rows = [['Email', 'Name', 'Source', 'Subscribed Date']];
    for (const sub of subscribers) {
      const emailKey = sub.email.toLowerCase();
      if (seen.has(emailKey)) continue;
      seen.add(emailKey);
      const safeName = (sub.name || '').replace(/"/g, '""');
      const dateStr = new Date(sub.subscribedAtMs).toISOString();
      rows.push([`"${sub.email}"`, `"${safeName}"`, sub.source, dateStr]);
    }
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'betara-newsletter-subscribers.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (authLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-sm text-[#526058]">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-8 space-y-5 text-center">
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Betara Muhammad Enterprises Logo"
            referrerPolicy="no-referrer"
            className="w-16 h-16 mx-auto object-contain rounded-lg border border-[#E4E0D5] p-1"
          />
          <div className="space-y-2">
            <h1 className="font-display font-bold text-2xl text-[#1E2923]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-[#526058] leading-relaxed">
              Sign in with the authorized administrator Google account (
              <span className="font-mono text-[#1E2923]">{ADMIN_EMAIL}</span>) to publish blog articles and manage newsletter subscribers.
            </p>
          </div>
          {authError && (
            <p className="text-xs font-medium text-red-700" role="alert">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-8 space-y-4 text-center">
          <h1 className="font-display font-bold text-2xl text-[#1E2923]">
            Access Restricted
          </h1>
          <p className="text-sm text-[#526058] leading-relaxed">
            You are signed in as <span className="font-mono text-[#1E2923]">{user.email}</span>. Only{' '}
            <span className="font-mono text-[#0D5C2E]">{ADMIN_EMAIL}</span> has administrator permissions for Betara Muhammad Enterprises.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F3F1EA] text-[#1E2923] text-sm font-semibold rounded-lg hover:bg-[#E4E0D5] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E4E0D5] pb-6">
        <div>
          <p className="text-xs font-mono text-[#0D5C2E] uppercase tracking-wider">
            Verified Admin · {user.email}
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923] mt-1">
            Content &amp; Subscriber Management
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 bg-[#F3F1EA] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'blog' ? 'bg-white text-[#1E2923] shadow-sm' : 'text-[#526058]'
              }`}
            >
              Blog Posts ({allPosts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('subscribers')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'subscribers'
                  ? 'bg-white text-[#1E2923] shadow-sm'
                  : 'text-[#526058]'
              }`}
            >
              Newsletter ({uniqueSubscriberCount})
            </button>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#526058] bg-white border border-[#E4E0D5] rounded-lg hover:text-[#1E2923] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {activeTab === 'blog' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Blog Editor Form */}
          <form
            onSubmit={handleSavePost}
            className="lg:col-span-7 bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display font-bold text-xl text-[#1E2923]">
                {editingId ? 'Edit Article' : 'Publish New Update'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-[#526058] hover:text-[#1E2923] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="post-title" className="block text-sm font-medium text-[#1E2923]">
                Title
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                maxLength={SCHEMA_LIMITS.BLOG_TITLE_MAX}
                placeholder="e.g. Dry-Season Groundnut Hay Restock in Biu"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="post-slug" className="block text-sm font-medium text-[#1E2923]">
                  URL Slug
                </label>
                <input
                  id="post-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  maxLength={SCHEMA_LIMITS.BLOG_SLUG_MAX}
                  placeholder="dry-season-groundnut-hay-restock"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="post-category" className="block text-sm font-medium text-[#1E2923]">
                  Category
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BlogCategory)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                >
                  {BLOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="post-excerpt" className="font-medium text-sm text-[#1E2923]">
                  Short Summary
                </label>
                <span className="font-mono text-[#526058] tabular-nums">
                  {excerpt.length}/{SCHEMA_LIMITS.BLOG_EXCERPT_MAX}
                </span>
              </div>
              <textarea
                id="post-excerpt"
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                maxLength={SCHEMA_LIMITS.BLOG_EXCERPT_MAX}
                placeholder="Brief summary shown on the blog cards..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1E2923]">Select Cover Photo</p>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {MEDIA_ASSETS.map((asset) => (
                  <button
                    key={asset.path}
                    type="button"
                    onClick={() => setCoverImage(asset.path)}
                    title={asset.label}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      coverImage === asset.path
                        ? 'border-[#0D5C2E] ring-2 ring-[#0D5C2E]/25'
                        : 'border-[#E4E0D5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={asset.path}
                      alt={asset.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="post-content" className="font-medium text-sm text-[#1E2923]">
                  Full Article Content
                </label>
                <span className="font-mono text-[#526058] tabular-nums">
                  {content.length}/{SCHEMA_LIMITS.BLOG_CONTENT_MAX}
                </span>
              </div>
              <textarea
                id="post-content"
                rows={7}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={SCHEMA_LIMITS.BLOG_CONTENT_MAX}
                placeholder="Write your full field update or company announcement..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-1.5">
                <label htmlFor="post-author" className="block text-sm font-medium text-[#1E2923]">
                  Author Name
                </label>
                <input
                  id="post-author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  maxLength={SCHEMA_LIMITS.BLOG_AUTHOR_MAX}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4E0D5] rounded-lg"
                />
              </div>

              <label className="flex items-center gap-2.5 pt-5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="w-4 h-4 accent-[#0D5C2E]"
                />
                <span className="text-sm font-medium text-[#1E2923]">
                  Published (visible to public visitors)
                </span>
              </label>
            </div>

            {formError && (
              <p className="text-sm font-medium text-red-700" role="alert">
                {formError}
              </p>
            )}
            {formSuccess && (
              <p className="text-sm font-medium text-[#0D5C2E]" role="status">
                {formSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={savingPost}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>
                {savingPost ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Article'}
              </span>
            </button>
          </form>

          {/* Existing Posts List */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[#1E2923]">
                Stored Blog Articles
              </h2>
              {allPosts.length === 0 && (
                <button
                  type="button"
                  onClick={handleSeedStarterPosts}
                  disabled={seeding}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F3F1EA] text-[#0D5C2E] text-xs font-semibold rounded-lg hover:bg-[#E4E0D5] cursor-pointer"
                >
                  <Sprout className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{seeding ? 'Importing...' : 'Import 4 Starter Articles'}</span>
                </button>
              )}
            </div>

            {allPosts.length === 0 ? (
              <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 text-sm text-[#526058] space-y-2">
                <p className="font-semibold text-[#1E2923]">No articles saved in Firestore yet.</p>
                <p>
                  Public visitors currently see starter company updates. Publish a new post on the left or click &ldquo;Import 4 Starter Articles&rdquo; to edit them in your database.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {allPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white border border-[#E4E0D5] rounded-xl p-4 flex items-start gap-3.5"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#F3F1EA]">
                      <SafeImage
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-xs text-[#526058]">
                        {post.category} · {post.published ? 'Published' : 'Draft'}
                      </p>
                      <h3 className="text-sm font-semibold text-[#1E2923] truncate">
                        {post.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => startEdit(post)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0D5C2E] hover:underline cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePublished(post)}
                          className="text-xs font-medium text-[#526058] hover:text-[#1E2923] cursor-pointer"
                        >
                          {post.published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              collection: 'blog_posts',
                              id: post.id,
                              label: post.title,
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Newsletter Subscribers Tab */
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E2923]">
                Newsletter Subscribers
              </h2>
              <p className="text-sm text-[#526058]">
                {uniqueSubscriberCount} unique email addresses ({subscribers.length} total signups)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={subSearch}
                onChange={(e) => setSubSearch(e.target.value)}
                placeholder="Filter by email or name..."
                className="px-3.5 py-2 text-sm border border-[#E4E0D5] rounded-lg focus:outline-none focus:border-[#0D5C2E]"
              />
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={subscribers.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0D5C2E] text-white text-xs font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {filteredSubscribers.length === 0 ? (
            <p className="text-sm text-[#526058] py-8 text-center">
              No newsletter subscribers recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E4E0D5] text-xs font-mono uppercase text-[#526058]">
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Source</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 pl-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E0D5]/70">
                  {filteredSubscribers.map((sub) => (
                    <tr key={sub.id}>
                      <td className="py-3 pr-4 font-mono text-xs text-[#1E2923]">{sub.email}</td>
                      <td className="py-3 px-4 text-[#526058]">{sub.name || '—'}</td>
                      <td className="py-3 px-4 text-xs text-[#526058] capitalize">{sub.source}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#526058] tabular-nums">
                        {new Date(sub.subscribedAtMs).toLocaleDateString('en-NG')}
                      </td>
                      <td className="py-3 pl-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              collection: 'newsletter_subscribers',
                              id: sub.id,
                              label: sub.email,
                            })
                          }
                          className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E4E0D5] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-[#1E2923]">
              Confirm Removal
            </h3>
            <p className="text-sm text-[#526058]">
              Are you sure you want to permanently remove{' '}
              <span className="font-semibold text-[#1E2923]">{deleteTarget.label}</span>?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-[#526058] bg-[#F3F1EA] rounded-lg hover:bg-[#E4E0D5] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-700 rounded-lg hover:bg-red-800 cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
