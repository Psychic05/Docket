import React from 'react';
import { Bookmark, ExternalLink, Plus, X } from 'lucide-react';
import { Product, ScreenRoute } from '../types/docket';
import { Badge, Button, IconButton } from '../components/ui/DocketPrimitives';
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
  const availableToAdd = allProducts.filter(p => !comparedProducts.some(c => c.id === p.id));

  return (
    <div className="page-container" style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <nav className="dk-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => onNavigate({ name: 'home' })}>Home</button>
        <span>›</span>
        <span style={{ color: 'var(--text-heading)' }}>Compare Dossiers</span>
      </nav>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <h1 className="t-h4">Compare Models</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {comparedProducts.length > 3 && <Badge>Scroll right for 4th+ →</Badge>}
          {availableToAdd.length > 0 && (
            <select
              className="dk-select"
              style={{ width: 210, height: 36, borderColor: 'var(--border-action)', color: 'var(--text-action)' }}
              value=""
              onChange={e => { if (e.target.value) onAddProductToCompare(e.target.value); }}
              aria-label="Add Product"
            >
              <option value="">+ Add Product</option>
              {availableToAdd.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          )}
          {comparedProducts.length >= 2 && (
            <Button variant="fill" onClick={onSaveComparison}>
              <Bookmark size={14} /> Save Comparison
            </Button>
          )}
        </div>
      </div>

      {comparedProducts.length === 0 ? (
        <div className="dk-empty">
          <h2 className="t-h6">No products selected for comparison</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
            Pick 2 or more products from Home or Search (or use "+ Add Product" above) to compare them side-by-side.
          </p>
          <Button variant="fill" onClick={() => onNavigate({ name: 'search', query: '' })}>
            <Plus size={14} /> Browse Products
          </Button>
        </div>
      ) : (
        <div className="dk-compare-scroll">
          <table className="dk-compare-table">
            <thead>
              <tr>
                <th />
                {comparedProducts.map(p => (
                  <th key={p.id}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-heading)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {p.name}
                        </span>
                        <IconButton variant="transparent" aria-label={`Remove ${p.name}`} onClick={() => onRemoveFromCompare(p.id)} style={{ width: 24, height: 24 }}>
                          <X size={13} />
                        </IconButton>
                      </div>

                      <div
                        style={{
                          width: '100%', height: 84, borderRadius: 'var(--radius-md)',
                          background: p.imageTint, border: '1px solid var(--border-default)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: 18,
                        }}
                      >
                        {p.imageGlyph}
                      </div>

                      <div className="t-h5" style={{ fontWeight: 500 }}>${p.price.toLocaleString()}</div>
                      <span style={{ fontSize: 11, color: 'var(--text-success)' }}>n = {120 + p.docketScore} verified owners</span>
                      <Button variant="transparent" size="sm" onClick={() => onNavigate({ name: 'product', productId: p.id })}>
                        Details <ExternalLink size={12} />
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="dk-compare-group-row">
                <td colSpan={comparedProducts.length + 1}>
                  <div className="t-h6">Longevity & Durability</div>
                  <div className="t-caption">4 owner-verified durability scores.</div>
                </td>
              </tr>
              {['Build Quality', 'Failure Rate', 'Repairability', 'Value Over Time'].map(metricLabel => {
                const maxScore = Math.max(...comparedProducts.map(p => p.metrics.find(m => m.label === metricLabel)?.score || 0));
                return (
                  <tr key={metricLabel}>
                    <td>{metricLabel}</td>
                    {comparedProducts.map(p => {
                      const m = p.metrics.find(x => x.label === metricLabel);
                      const isBest = m && m.score === maxScore && comparedProducts.length > 1;
                      const isLow = m && m.score < 6.5;
                      return (
                        <td key={p.id}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <span className="t-h5">{m ? `${m.score.toFixed(1)}/10` : '—'}</span>
                            {isBest && <Badge>Best</Badge>}
                            {isLow && <Badge tone="error">Low</Badge>}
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
                  <div className="t-caption">Spec sheet claims checked against field logs.</div>
                </td>
              </tr>
              <tr>
                <td>Key Spec Check</td>
                {comparedProducts.map(p => {
                  const s = p.specs[0];
                  return (
                    <td key={p.id}>
                      {s && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                          <Badge tone={s.verdict === 'Matches' ? 'success' : s.verdict === 'Overstated' ? 'error' : 'warning'}>
                            {s.verdict}
                          </Badge>
                          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-heading)' }}>{s.reality}</div>
                          <div className="t-caption">Claimed: {s.claimed}</div>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr className="dk-compare-group-row">
                <td colSpan={comparedProducts.length + 1}>
                  <div className="t-h6">Owner Pros & Cons</div>
                </td>
              </tr>
              <tr>
                <td>Pros</td>
                {comparedProducts.map(p => <td key={p.id} style={{ textAlign: 'left', fontSize: 13 }}>• {p.topPro}</td>)}
              </tr>
              <tr>
                <td>Cons</td>
                {comparedProducts.map(p => <td key={p.id} style={{ textAlign: 'left', fontSize: 13 }}>• {p.topCon}</td>)}
              </tr>
              <tr>
                <td>True Cost / Year</td>
                {comparedProducts.map(p => <td key={p.id} style={{ fontSize: 13 }}>{p.trueCostPerYear}</td>)}
              </tr>
              <tr>
                <td>Reviews Summary</td>
                {comparedProducts.map(p => (
                  <td key={p.id}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <div className="dk-avatar-group">
                        {['M', 'H', 'D', 'P', '+'].map((c, i) => <span key={i} className="dk-avatar-group__item">{c}</span>)}
                      </div>
                      <Button variant="transparent" size="sm" onClick={() => onNavigate({ name: 'product', productId: p.id })}>
                        Read logs <ExternalLink size={12} />
                      </Button>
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
