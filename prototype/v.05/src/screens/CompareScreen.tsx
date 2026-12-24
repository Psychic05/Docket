import React, { useState } from 'react';
import { ArrowRight, Bookmark, Plus } from 'lucide-react';
import { Product, ScreenRoute } from '@docket/types/docket';
import {
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  ComparisonBars,
  ComparisonHeader,
  Dropdown,
  EmptyState,
  Link,
} from '@docket/components';
import './Screens.css';

interface CompareScreenProps {
  allProducts: Product[];
  comparedProducts: Product[];
  onAddProductToCompare: (id: string) => void;
  onRemoveFromCompare: (id: string) => void;
  onSaveComparison: () => void;
  onNavigate: (r: ScreenRoute) => void;
}

export const CompareScreen: React.FC<CompareScreenProps> = ({
  allProducts,
  comparedProducts,
  onAddProductToCompare,
  onRemoveFromCompare,
  onSaveComparison,
  onNavigate,
}) => {
  const [currentlyOwnedId, setCurrentlyOwnedId] = useState<string | null>(null);
  const availableToAdd = allProducts.filter(p => !comparedProducts.some(c => c.id === p.id));
  const ownedProduct = comparedProducts.find(p => p.id === currentlyOwnedId) || null;

  return (
    <div className="page-container dk-compare-page">
      <Breadcrumb
        items={[
          { label: 'Home', onClick: () => onNavigate({ name: 'home' }) },
          { label: 'Compare Dossiers', active: true },
        ]}
      />

      <div className="dk-compare-header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h1 className="t-h4">Compare Models</h1>
          <span className="t-caption">Side-by-side durability scores, verified specs, and real ownership costs.</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {comparedProducts.length > 3 && (
            <Badge>
              Scroll right for 4th+ <ArrowRight size={12} strokeWidth={2} />
            </Badge>
          )}
          {availableToAdd.length > 0 && (
            <div style={{ width: 220 }}>
              <Dropdown
                value=""
                placeholder="+ Add Product"
                onChange={val => { if (val) onAddProductToCompare(val); }}
                options={availableToAdd.map(p => ({ value: p.id, label: p.name }))}
              />
            </div>
          )}
          {comparedProducts.length >= 2 && (
            <Button variant="fill" onClick={onSaveComparison}>
              <Bookmark size={14} /> Save Comparison
            </Button>
          )}
        </div>
      </div>

      {comparedProducts.length === 0 ? (
        <EmptyState
          type="page"
          title="No products selected for comparison"
          description='Pick 2 or more products from Home or Search (or use "+ Add Product" above) to compare them side-by-side.'
          action={
            <Button variant="fill" iconLeft={<Plus size={16} />} onClick={() => onNavigate({ name: 'search', query: '' })}>
              Browse Products
            </Button>
          }
        />
      ) : (
        <div className="dk-compare-scroll">
          <table className="dk-compare-table">
            <thead>
              <tr>
                <th />
                {comparedProducts.map(p => {
                  const isOwned = currentlyOwnedId === p.id;
                  return (
                    <th key={p.id}>
                      <ComparisonHeader
                        name={p.name}
                        variantName={p.variants[0]?.name || p.category}
                        price={p.price}
                        reviewCount={p.verifiedOwners}
                        imageUrl={p.imageUrl}
                        imageGlyph={p.imageGlyph}
                        imageTint={p.imageTint}
                        isOwned={isOwned}
                        onToggleOwned={() => setCurrentlyOwnedId(isOwned ? null : p.id)}
                        onRemove={() => onRemoveFromCompare(p.id)}
                        onOpen={() => onNavigate({ name: 'product', productId: p.id })}
                      />
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              <tr className="dk-compare-group-row">
                <td colSpan={comparedProducts.length + 1}>
                  <div className="t-h6">Longevity & Durability</div>
                  <div className="t-caption">4 owner-verified durability scores and variant-level traps.</div>
                </td>
              </tr>
              <tr>
                <td>Variant Traps</td>
                {comparedProducts.map(p => {
                  const traps = p.defaultTraps || [];
                  return (
                    <td key={p.id} style={{ textAlign: 'left' }}>
                      {traps.length === 0 ? (
                        <span className="t-caption">None flagged</span>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {traps.map(t => (
                            <Badge key={t} tone="error" style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '4px 8px' }}>
                              {t}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
              {['Monetary Repair Value', 'Fix Speed', 'Repair Safety', 'Repair Simplicity'].map(metricLabel => {
                const maxScore = Math.max(...comparedProducts.map(p => p.metrics.find(m => m.label === metricLabel)?.score || 0));
                const ownedScore = ownedProduct?.metrics.find(m => m.label === metricLabel)?.score;
                return (
                  <tr key={metricLabel}>
                    <td>{metricLabel}</td>
                    {comparedProducts.map(p => {
                      const m = p.metrics.find(x => x.label === metricLabel);
                      const isBest = m && m.score === maxScore && comparedProducts.length > 1;
                      const isLow = m && m.score < 6.5;
                      const isRegression = ownedProduct && p.id !== ownedProduct.id && m && typeof ownedScore === 'number' && m.score < ownedScore - 0.5;
                      return (
                        <td key={p.id}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                            <span className="t-h5">{m ? `${m.score.toFixed(1)}/10` : '—'}</span>
                            {isBest && <Badge>Best</Badge>}
                            {isLow && <Badge tone="error">Low</Badge>}
                            {isRegression && <Badge tone="warning">Regression vs owned</Badge>}
                          </div>
                          <div className="t-caption" style={{ marginTop: 4 }}>{m?.summary}</div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              <tr className="dk-compare-group-row">
                <td colSpan={comparedProducts.length + 1}>
                  <div className="t-h6">Claimed vs. Reality</div>
                  <div className="t-caption">All spec sheet claims checked against field logs with Comparison Bars.</div>
                </td>
              </tr>
              <tr>
                <td>All Verified Specs</td>
                {comparedProducts.map(p => (
                  <td key={p.id} style={{ verticalAlign: 'top', textAlign: 'left' }}>
                    {p.specs.length === 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, padding: '8px 0' }}>
                        <span className="t-caption">No details yet for this product.</span>
                        <Link
                          variant="action"
                          href={`#add-specs-${p.id}`}
                          onClick={e => {
                            e.preventDefault();
                            onNavigate({ name: 'product', productId: p.id });
                          }}
                        >
                          + Add details
                        </Link>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {p.specs.map(s => (
                          <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingBottom: 8, borderBottom: '1px solid var(--border-default)', minWidth: 0 }}>
                            <div style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                                <span className="t-body-sm" style={{ color: s.verdict === 'Overstated' ? 'var(--text-error)' : 'var(--text-success)' }}>
                                  {s.label}
                                </span>
                                <Badge tone={s.verdict === 'Overstated' ? 'error' : 'success'}>{s.verdict}</Badge>
                              </div>
                              <div className="t-body-sm" style={{ color: 'var(--text-heading)', marginTop: 2 }}>{s.reality}</div>
                              <div className="t-caption">Claimed: {s.claimed}</div>
                            </div>
                            <ComparisonBars
                              claimedValue={s.claimedValue}
                              foundValue={s.foundValue}
                              verdict={s.verdict}
                              label={s.label}
                              lowerIsBetter={s.lowerIsBetter}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              <tr className="dk-compare-group-row">
                <td colSpan={comparedProducts.length + 1}>
                  <div className="t-h6">Owner Pros & Cons</div>
                </td>
              </tr>
              <tr>
                <td>Pros</td>
                {comparedProducts.map(p => (
                  <td key={p.id} style={{ textAlign: 'left' }} className="t-body-sm">
                    {p.topPro?.trim() && !p.topPro.toLowerCase().includes('awaiting') ? (
                      <span>• {p.topPro}</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                        <span className="t-caption">No details yet.</span>
                        <Link
                          variant="action"
                          href={`#add-pro-${p.id}`}
                          onClick={e => {
                            e.preventDefault();
                            onNavigate({ name: 'product', productId: p.id });
                          }}
                        >
                          + Add details
                        </Link>
                      </div>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Cons</td>
                {comparedProducts.map(p => (
                  <td key={p.id} style={{ textAlign: 'left' }} className="t-body-sm">
                    {p.topCon?.trim() && !p.topCon.toLowerCase().includes('no recurring') ? (
                      <span>• {p.topCon}</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                        <span className="t-caption">No details yet.</span>
                        <Link
                          variant="action"
                          href={`#add-con-${p.id}`}
                          onClick={e => {
                            e.preventDefault();
                            onNavigate({ name: 'product', productId: p.id });
                          }}
                        >
                          + Add details
                        </Link>
                      </div>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>True Cost / Year</td>
                {comparedProducts.map(p => {
                  const isMoreExpensive = ownedProduct && p.id !== ownedProduct.id && (p.trueCostPerYearNum ?? 0) > (ownedProduct.trueCostPerYearNum ?? 0);
                  return (
                    <td key={p.id} style={{ fontSize: 13 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                        <span>{p.trueCostPerYear}</span>
                        {isMoreExpensive && <Badge tone="warning">Higher / yr</Badge>}
                      </div>
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td>Reviews Summary</td>
                {comparedProducts.map(p => (
                  <td key={p.id}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <AvatarGroup
                        maxVisible={4}
                        items={[
                          { name: 'Maya', initials: 'M' },
                          { name: 'Hannah', initials: 'H' },
                          { name: 'Daniel', initials: 'D' },
                          { name: 'Priya', initials: 'P' },
                          { name: 'Alex', initials: 'A' },
                        ]}
                      />
                      <Link
                        variant="action"
                        href={`#logs-${p.id}`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate({ name: 'product', productId: p.id });
                        }}
                      >
                        Read logs
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
