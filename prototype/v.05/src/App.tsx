import React, { useEffect, useRef, useState } from 'react';
import {
  ActiveDialog,
  Product,
  ProductReview,
  ProductVariant,
  ReviewerTier,
  ScreenRoute,
  UserProfile,
} from '@docket/types/docket';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './data/mockData';
import {
  AddProductDialog,
  AddVariantDialog,
  AuthDialog,
  CompareFloat,
  Footer,
  InfoCard,
  Navbar,
  OnboardingDialog,
  ReplyDialog,
  ReportProductDialog,
  ReportReviewDialog,
  ReviewDialog,
} from '@docket/components';
import { HomeScreen } from './screens/HomeScreen';
import { SearchScreen } from './screens/SearchScreen';
import { ProductScreen } from './screens/ProductScreen';
import { CompareScreen } from './screens/CompareScreen';
import { ProfileScreen } from './screens/ProfileScreen';

const STORAGE_KEY = 'docket_proto_state_v6';

const DEFAULT_USER: UserProfile = {
  loggedIn: false,
  name: 'Guest',
  handle: '@guest',
  email: '',
  tier: null,
  bookmarkedIds: [],
  savedComparisons: [],
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export const App: React.FC = () => {
  const saved = loadSavedState();
  const [route, setRoute] = useState<ScreenRoute>({ name: 'home' });
  const [products, setProducts] = useState<Product[]>(saved?.products || INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<ProductReview[]>(saved?.reviews || INITIAL_REVIEWS);
  const [user, setUser] = useState<UserProfile>(saved?.user || DEFAULT_USER);
  const [compareIds, setCompareIds] = useState<string[]>(saved?.compareIds || []);
  const [compareFloatVisible, setCompareFloatVisible] = useState<boolean>(false);
  const [dialog, setDialog] = useState<ActiveDialog>(null);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const snackTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ products, reviews, user, compareIds }));
    } catch {}
  }, [products, reviews, user, compareIds]);

  const toast = (msg: string) => {
    setSnackbar(msg);
    if (snackTimer.current) window.clearTimeout(snackTimer.current);
    snackTimer.current = window.setTimeout(() => setSnackbar(null), 2600);
  };

  const navigate = (r: ScreenRoute) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Guest-gating helper: opens AuthDialog first, then runs action upon login/signup
  const requireAuth = (action: () => void) => {
    if (user.loggedIn) {
      action();
    } else {
      setDialog({ type: 'auth', mode: 'signup', pendingAction: action });
    }
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds(prev => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter(id => id !== productId) : [...prev, productId];
      if (!exists) setCompareFloatVisible(true);
      return next;
    });
  };

  const handleToggleBookmark = (productId: string) => {
    requireAuth(() => {
      setUser(prev => {
        const exists = prev.bookmarkedIds.includes(productId);
        const next = exists
          ? prev.bookmarkedIds.filter(id => id !== productId)
          : [...prev.bookmarkedIds, productId];
        toast(exists ? 'Removed from bookmarks' : 'Saved to Profile bookmarks');
        return { ...prev, bookmarkedIds: next };
      });
    });
  };

  const handleSaveComparison = () => {
    requireAuth(() => {
      if (compareIds.length < 2) return;
      const names = compareIds
        .map(id => products.find(p => p.id === id)?.name.split(' (')[0])
        .filter(Boolean)
        .slice(0, 3)
        .join(' vs ');
      setUser(prev => ({
        ...prev,
        savedComparisons: [
          {
            id: 'cmp-' + Date.now(),
            title: names + (compareIds.length > 3 ? ` +${compareIds.length - 3}` : ''),
            productIds: [...compareIds],
            savedAt: 'Dec 12, 2026',
          },
          ...prev.savedComparisons,
        ],
      }));
      toast('Comparison saved to Profile');
    });
  };

  const handleAddVariant = (productId: string, variant: ProductVariant) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, variants: [...p.variants, variant] } : p))
    );
    toast(`Added variant "${variant.name}"`);
  };

  const handleSubmitReview = (rev: ProductReview) => {
    setReviews(prev => {
      const exists = prev.some(r => r.id === rev.id);
      return exists ? prev.map(r => (r.id === rev.id ? rev : r)) : [rev, ...prev];
    });
    toast('Review saved to Product Page');
  };

  const handlePostReply = (reviewId: string, body: string) => {
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? {
              ...r,
              replies: [
                ...r.replies,
                {
                  id: 'rep-' + Date.now(),
                  author: user.name,
                  handle: user.handle,
                  tier: user.tier || 2,
                  date: 'Dec 12, 2026',
                  body,
                },
              ],
            }
          : r
      )
    );
    toast('Reply posted');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts(INITIAL_PRODUCTS);
    setReviews(INITIAL_REVIEWS);
    setUser(DEFAULT_USER);
    setCompareIds([]);
    setCompareFloatVisible(false);
    setRoute({ name: 'home' });
    toast('Demo data reset to Guest state');
  };

  const activeProduct =
    route.name === 'product'
      ? products.find(p => p.id === route.productId) || products[0]
      : null;

  const comparedProducts = compareIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const isFloatOpen = compareFloatVisible && route.name !== 'compare';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: isFloatOpen ? 96 : 0 }}>
      <Navbar
        route={route}
        user={user}
        compareCount={compareIds.length}
        searchInputRef={searchInputRef}
        onNavigate={navigate}
        onOpenAuth={mode => setDialog({ type: 'auth', mode })}
        onStartOnboarding={() => setDialog({ type: 'onboarding' })}
        onAddProduct={() => requireAuth(() => setDialog({ type: 'add-product' }))}
      />

      <main style={{ flex: 1 }}>
        {route.name === 'home' && (
          <HomeScreen
            products={products}
            reviews={reviews}
            compareIds={compareIds}
            bookmarkedIds={user.bookmarkedIds}
            onNavigate={navigate}
            onToggleCompare={handleToggleCompare}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {route.name === 'search' && (
          <SearchScreen
            query={route.query}
            initialCategory={route.category}
            products={products}
            reviews={reviews}
            compareIds={compareIds}
            bookmarkedIds={user.bookmarkedIds}
            onNavigate={navigate}
            onToggleCompare={handleToggleCompare}
            onToggleBookmark={handleToggleBookmark}
            onAddProduct={initialName => requireAuth(() => setDialog({ type: 'add-product', initialName }))}
          />
        )}

        {route.name === 'product' && activeProduct && (
          <ProductScreen
            product={activeProduct}
            reviews={reviews.filter(r => r.productId === activeProduct.id)}
            viewerTier={user.tier}
            isCompared={compareIds.includes(activeProduct.id)}
            isBookmarked={user.bookmarkedIds.includes(activeProduct.id)}
            onNavigate={navigate}
            onToggleCompare={() => handleToggleCompare(activeProduct.id)}
            onToggleBookmark={() => handleToggleBookmark(activeProduct.id)}
            onWriteReview={variantName =>
              requireAuth(() => setDialog({ type: 'review', productId: activeProduct.id, variantName }))
            }
            onAddVariant={() =>
              requireAuth(() => setDialog({ type: 'add-variant', productId: activeProduct.id }))
            }
            onStartOnboarding={() => setDialog({ type: 'onboarding' })}
            onReportSpec={() =>
              requireAuth(() => setDialog({ type: 'report-product', productId: activeProduct.id }))
            }
            onReportReview={reviewId =>
              requireAuth(() => setDialog({ type: 'report-review', productId: activeProduct.id, reviewId }))
            }
            onReplyReview={reviewId =>
              requireAuth(() => setDialog({ type: 'reply', productId: activeProduct.id, reviewId }))
            }
          />
        )}

        {route.name === 'compare' && (
          <CompareScreen
            allProducts={products}
            comparedProducts={comparedProducts}
            onAddProductToCompare={id => setCompareIds(prev => (prev.includes(id) ? prev : [...prev, id]))}
            onRemoveFromCompare={id => setCompareIds(prev => prev.filter(x => x !== id))}
            onSaveComparison={handleSaveComparison}
            onNavigate={navigate}
          />
        )}

        {route.name === 'profile' && (
          <ProfileScreen
            user={user}
            products={products}
            reviews={reviews}
            compareIds={compareIds}
            onUpdateProfile={patch => {
              setUser(prev => ({ ...prev, ...patch }));
              toast('Profile updated');
            }}
            onStartOnboarding={() => setDialog({ type: 'onboarding' })}
            onOpenAuth={mode => setDialog({ type: 'auth', mode })}
            onLogOut={() => {
              setUser(DEFAULT_USER);
              navigate({ name: 'home' });
              toast('Signed out');
            }}
            onNavigate={navigate}
            onLoadComparison={ids => {
              setCompareIds(ids);
              navigate({ name: 'compare' });
            }}
            onToggleCompare={handleToggleCompare}
            onToggleBookmark={handleToggleBookmark}
            onStartReview={productId => requireAuth(() => setDialog({ type: 'review', productId }))}
            onEditReview={(productId, editReviewId) =>
              requireAuth(() => setDialog({ type: 'review', productId, editReviewId }))
            }
            onReplyReview={(productId, reviewId) =>
              requireAuth(() => setDialog({ type: 'reply', productId, reviewId }))
            }
            onReportReview={(productId, reviewId) =>
              requireAuth(() => setDialog({ type: 'report-review', productId, reviewId }))
            }
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onAddProduct={() => requireAuth(() => setDialog({ type: 'add-product' }))}
        onResetDemo={handleResetDemo}
      />

      {/* Compare Float (hidden on Compare page itself) */}
      <CompareFloat
        visible={compareFloatVisible && route.name !== 'compare'}
        products={comparedProducts}
        onRemove={id => setCompareIds(prev => prev.filter(x => x !== id))}
        onAddMore={() => {
          navigate({ name: 'search', query: '' });
          setTimeout(() => searchInputRef.current?.focus(), 60);
        }}
        onOpenCompare={() => {
          setCompareFloatVisible(false);
          navigate({ name: 'compare' });
        }}
        onSaveComparison={handleSaveComparison}
        onDismiss={() => setCompareFloatVisible(false)}
      />

      {/* --- ALL 8 DIALOG FLOWS --- */}
      {dialog?.type === 'auth' && (
        <AuthDialog
          initialMode={dialog.mode}
          onClose={() => setDialog(null)}
          onCompleteAuth={({ name, handle, email, startOnboarding }) => {
            const pending = dialog.pendingAction;
            setUser(prev => ({ ...prev, loggedIn: true, name, handle, email }));
            if (startOnboarding) {
              setDialog({ type: 'onboarding' });
            } else {
              setDialog(null);
              if (pending) pending();
              else toast(`Signed in as ${handle}`);
            }
          }}
        />
      )}

      {dialog?.type === 'onboarding' && (
        <OnboardingDialog
          isGuest={!user.loggedIn}
          onClose={() => setDialog(null)}
          onSaveTier={(tier: ReviewerTier) => {
            setUser(prev => ({ ...prev, tier }));
            setDialog(null);
            toast(user.loggedIn ? `Saved Reviewer Tier ${tier} to your profile` : `Applied Reviewer Tier ${tier} to your session`);
          }}
          onCreateAccount={(tier: ReviewerTier) => {
            setUser(prev => ({ ...prev, tier }));
            setDialog({ type: 'auth', mode: 'signup' });
          }}
        />
      )}

      {dialog?.type === 'add-product' && (
        <AddProductDialog
          initialName={dialog.initialName}
          existingProducts={products}
          onClose={() => setDialog(null)}
          onOpenProduct={id => {
            setDialog(null);
            navigate({ name: 'product', productId: id });
          }}
          onCreateProduct={prod => {
            setProducts(prev => [prod, ...prev]);
            toast(`Published "${prod.name}"`);
          }}
          onStartReview={productId => setDialog({ type: 'review', productId })}
        />
      )}

      {dialog?.type === 'add-variant' && (() => {
        const prod = products.find(p => p.id === dialog.productId);
        if (!prod) return null;
        return (
          <AddVariantDialog
            product={prod}
            onClose={() => setDialog(null)}
            onAddVariant={v => handleAddVariant(prod.id, v)}
          />
        );
      })()}

      {dialog?.type === 'review' && (() => {
        const prod = products.find(p => p.id === dialog.productId);
        if (!prod) return null;
        const existingRev = dialog.editReviewId ? reviews.find(r => r.id === dialog.editReviewId) : undefined;
        return (
          <ReviewDialog
            product={prod}
            initialVariant={dialog.variantName}
            initialReview={existingRev}
            user={user}
            onClose={() => setDialog(null)}
            onSubmitReview={handleSubmitReview}
          />
        );
      })()}

      {dialog?.type === 'report-product' && (() => {
        const prod = products.find(p => p.id === dialog.productId);
        if (!prod) return null;
        return (
          <ReportProductDialog
            product={prod}
            onClose={() => setDialog(null)}
            onSubmitted={() => toast('Spec report submitted for moderation')}
          />
        );
      })()}

      {dialog?.type === 'report-review' && (() => {
        const rev = reviews.find(r => r.id === dialog.reviewId);
        if (!rev) return null;
        return (
          <ReportReviewDialog
            review={rev}
            onClose={() => setDialog(null)}
            onSubmitted={() => toast('Review flagged for moderation')}
          />
        );
      })()}

      {dialog?.type === 'reply' && (() => {
        const rev = reviews.find(r => r.id === dialog.reviewId);
        if (!rev) return null;
        return (
          <ReplyDialog
            review={rev}
            onClose={() => setDialog(null)}
            onPostReply={body => handlePostReply(rev.id, body)}
          />
        );
      })()}

      {snackbar && (
        <InfoCard
          type="snackbar"
          tone="info"
          title="Docket"
          message={snackbar}
          progressPercent={75}
          onDismiss={() => setSnackbar(null)}
        />
      )}
    </div>
  );
};

export default App;
