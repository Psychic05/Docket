import React, { useState } from 'react';
import { Product, ProductReview, ScreenRoute, TIER_META, UserProfile } from '@docket/types/docket';
import {
  Button,
  ButtonGroup,
  EmptyState,
  Input,
  ProductCard,
  ProfileInfo,
  ReviewCard,
  TabBar,
} from '@docket/components';
import './Screens.css';

interface ProfileScreenProps {
  user: UserProfile;
  products: Product[];
  reviews: ProductReview[];
  compareIds: string[];
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onStartOnboarding: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogOut: () => void;
  onNavigate: (r: ScreenRoute) => void;
  onLoadComparison: (productIds: string[]) => void;
  onToggleCompare: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onStartReview: (productId: string) => void;
  onEditReview: (productId: string, reviewId: string) => void;
  onReplyReview: (productId: string, reviewId: string) => void;
  onReportReview: (productId: string, reviewId: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  products,
  reviews,
  compareIds,
  onUpdateProfile,
  onStartOnboarding,
  onOpenAuth,
  onLogOut,
  onNavigate,
  onLoadComparison,
  onToggleCompare,
  onToggleBookmark,
  onStartReview,
  onEditReview,
  onReplyReview,
  onReportReview,
}) => {
  const [tab, setTab] = useState<'reviews' | 'saved' | 'comparisons' | 'settings'>('reviews');
  const [sortMode, setSortMode] = useState<'recent' | 'helpful'>('recent');
  const [editName, setEditName] = useState(user.name);
  const [editHandle, setEditHandle] = useState(user.handle);

  const authoredReviews = reviews.filter(r => r.handle === user.handle);
  const displayedReviews: ProductReview[] =
    authoredReviews.length > 0
      ? authoredReviews
      : reviews.slice(0, 2).map(r => ({
          ...r,
          author: user.name,
          handle: user.handle,
          tier: user.tier || r.tier,
        }));
  const sortedReviews = sortMode === 'helpful'
    ? [...displayedReviews].sort((a, b) => b.replies.length - a.replies.length)
    : displayedReviews;
  const ownedCount = new Set(displayedReviews.map(r => r.productId)).size;

  const bookmarkedProducts = products.filter(p => user.bookmarkedIds.includes(p.id));

  if (!user.loggedIn) {
    return (
      <div className="page-container" style={{ paddingTop: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <EmptyState
          type="page"
          title={user.tier ? `Guest Session · ${TIER_META[user.tier].title}` : 'Calibrate your Reviewer Tier without signing up'}
          description={
            user.tier
              ? 'Your repair skill tier is active for this session. Create a free account to sync saved products, comparisons, and ownership logs.'
              : 'Take the 30-second behavioral skill quiz as a guest so every product page calibrates to your comfort level, or sign in to save your profile.'
          }
          secondaryAction={
            <Button variant="outline" onClick={() => onOpenAuth('signup')}>
              Create Account / Log In
            </Button>
          }
          action={
            <Button variant="fill" onClick={onStartOnboarding}>
              {user.tier ? 'Retake 30s Tier Quiz' : 'Take 30s Tier Quiz'}
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Top Profile Info Card (Row variant — Figma 824:18653) */}
      <ProfileInfo
        type="row"
        handle={user.handle}
        caption={`${user.name} · San Jose, CA`}
        initials={user.name.slice(0, 2).toUpperCase()}
        tier="same"
        tierLabel={user.tier ? TIER_META[user.tier].short : 'Tier Uncalibrated'}
        stats={[
          { label: 'Verified Reviews', value: String(displayedReviews.length) },
          { label: 'Helpful Votes', value: '412 (Top 5%)' },
          { label: 'Owned Products', value: `${ownedCount} tracked` },
          { label: 'Avg. Ownership', value: '2.1 years' },
        ]}
        onSettings={() => setTab('settings')}
        onFlag={onStartOnboarding}
        onRetakeQuiz={onStartOnboarding}
        onLogOut={onLogOut}
      />

      {/* Full-Width Main Content */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <TabBar
            value={tab}
            onChange={v => setTab(v as 'reviews' | 'saved' | 'comparisons' | 'settings')}
            tabs={[
              { value: 'reviews', label: `Your Reviews (${displayedReviews.length})` },
              { value: 'saved', label: `Saved (${bookmarkedProducts.length})` },
              { value: 'comparisons', label: `Comparisons (${user.savedComparisons.length})` },
              { value: 'settings', label: 'Edit Profile' },
            ]}
          />

          {tab === 'reviews' && (
            <ButtonGroup
              value={sortMode}
              onChange={v => setSortMode(v as 'recent' | 'helpful')}
              options={[
                { value: 'recent', label: 'Recent' },
                { value: 'helpful', label: 'Helpful' },
              ]}
            />
          )}
        </div>

        {tab === 'reviews' && (
          <>
            <h2 className="t-h5">Your Reviews</h2>
            <div className="dk-grid-2">
              {sortedReviews.map(rev => {
                const prod = products.find(p => p.id === rev.productId);
                return (
                  <ReviewCard
                    key={rev.id}
                    review={rev}
                    viewerTier={user.tier}
                    productName={prod?.name}
                    onOpenProduct={prod ? () => onNavigate({ name: 'product', productId: prod.id }) : undefined}
                    onUpdate={() => onEditReview(rev.productId, rev.id)}
                    onReply={() => onReplyReview(rev.productId, rev.id)}
                    onReport={() => onReportReview(rev.productId, rev.id)}
                  />
                );
              })}
            </div>

            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 className="t-h5">Drafts</h2>
              <EmptyState
                type="compact"
                title="No drafts"
                description="Start a firsthand durability review for any product you own."
                action={
                  <Button variant="outline" onClick={() => onStartReview(products[0].id)}>
                    New draft
                  </Button>
                }
              />
            </div>
          </>
        )}

        {tab === 'saved' && (
          bookmarkedProducts.length === 0 ? (
            <EmptyState
              type="page"
              title="No bookmarked products yet"
              description="Bookmark products while browsing to track long-term reliability updates."
              action={<Button variant="outline" onClick={() => onNavigate({ name: 'home' })}>Browse Products</Button>}
            />
          ) : (
            <div className="dk-grid-4">
              {bookmarkedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  format="grid"
                  isCompared={compareIds.includes(p.id)}
                  isBookmarked={true}
                  reviewCount={reviews.filter(r => r.productId === p.id).length}
                  onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                  onToggleCompare={() => onToggleCompare(p.id)}
                  onToggleBookmark={() => onToggleBookmark(p.id)}
                />
              ))}
            </div>
          )
        )}

        {tab === 'comparisons' && (
          user.savedComparisons.length === 0 ? (
            <EmptyState
              type="page"
              title="No saved comparisons yet"
              description="Click Save on the Compare Float or Compare page to keep comparisons here."
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {user.savedComparisons.map(sc => (
                <div
                  key={sc.id}
                  role="button"
                  tabIndex={0}
                  className="dk-section dk-saved-compare-card"
                  style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  onClick={() => onLoadComparison(sc.productIds)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onLoadComparison(sc.productIds);
                    }
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{sc.title}</div>
                    <div className="t-caption">{sc.productIds.length} products · Saved {sc.savedAt}</div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'settings' && (
          <div className="dk-section" style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 460 }}>
            <h2 className="t-h6">Edit Profile & Account Settings</h2>
            <Input label="Display name" value={editName} onChange={setEditName} />
            <Input label="Username handle" value={editHandle} onChange={setEditHandle} />
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button
                variant="fill"
                onClick={() => {
                  onUpdateProfile({
                    name: editName.trim() || user.name,
                    handle: editHandle.startsWith('@') ? editHandle : `@${editHandle}`,
                  });
                  setTab('reviews');
                }}
              >
                Save Changes
              </Button>
              <Button variant="outline" onClick={onStartOnboarding}>
                {user.tier ? 'Retake Tier Quiz' : 'Start Tier Quiz'}
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
