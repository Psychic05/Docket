import React, { useState } from 'react';
import { Minus, Plus, Upload } from 'lucide-react';
import { Product, ProductReview, SpecVerdict, UserProfile } from '../types/docket';
import {
  Badge,
  Button,
  ButtonGroup,
  DialogShell,
  Input,
  ProgressBar,
  SelectDropdown,
  TextArea,
} from '../components/ui/DocketPrimitives';

type RevStep = 'variant' | 'metrics' | 'claimed' | 'written' | 'photos' | 'preview' | 'submit';

interface ReviewDialogProps {
  product: Product;
  initialVariant?: string;
  user: UserProfile;
  onClose: () => void;
  onSubmitReview: (review: ProductReview) => void;
}

export const ReviewDialog: React.FC<ReviewDialogProps> = ({
  product,
  initialVariant,
  user,
  onClose,
  onSubmitReview,
}) => {
  const [step, setStep] = useState<RevStep>('variant');
  const [variantName, setVariantName] = useState(initialVariant || product.variants[0]?.name || 'Base');
  const [duration, setDuration] = useState('6–12 months');
  const [scores, setScores] = useState({
    buildQuality: 8,
    failureRate: 9,
    repairability: 8,
    valueOverTime: 8,
  });
  const [verdicts, setVerdicts] = useState<Record<string, { verdict: SpecVerdict; note: string }>>(
    Object.fromEntries(product.specs.slice(0, 3).map(s => [s.id, { verdict: s.verdict, note: '' }]))
  );
  const [pro, setPro] = useState('');
  const [con, setCon] = useState('');
  const [body, setBody] = useState('');
  const [photosCount, setPhotosCount] = useState(0);
  const [confirmed, setConfirmed] = useState(true);

  const adjustScore = (key: keyof typeof scores, delta: number) => {
    setScores(prev => ({ ...prev, [key]: Math.min(10, Math.max(1, prev[key] + delta)) }));
  };

  const progressMap: Record<RevStep, { label: string; pct: number }> = {
    variant: { label: 'Step 1 of 6 · 16%', pct: 16 },
    metrics: { label: 'Step 2 of 6 · 33%', pct: 33 },
    claimed: { label: 'Step 3 of 6 · 50%', pct: 50 },
    written: { label: 'Step 4 of 6 · 66%', pct: 66 },
    photos: { label: 'Step 5 of 6 · 83%', pct: 83 },
    preview: { label: 'Step 6 of 6 · 100%', pct: 100 },
    submit: { label: 'Complete · 100%', pct: 100 },
  };

  const handlePublish = () => {
    const newRev: ProductReview = {
      id: 'rev-' + Date.now(),
      productId: product.id,
      variantName,
      author: user.name,
      handle: user.handle,
      tier: user.tier || 2,
      ownershipDuration: duration,
      date: 'Dec 12, 2026',
      scores,
      pro: pro.trim() || 'Solid everyday reliability and clean build.',
      con: con.trim() || 'Minor trade-offs under sustained load.',
      body:
        body.trim() ||
        `Owned the ${variantName} for ${duration}. Overall durability and real-world performance matched my expectations.`,
      claimedNotes: product.specs.slice(0, 3).map(s => ({
        spec: s.label,
        verdict: verdicts[s.id]?.verdict || 'Matches',
        note: verdicts[s.id]?.note || undefined,
      })),
      photosCount,
      replies: [],
    };
    onSubmitReview(newRev);
    setStep('submit');
  };

  const avg = ((scores.buildQuality + scores.failureRate + scores.repairability + scores.valueOverTime) / 4).toFixed(1);

  return (
    <DialogShell size="lg" onClose={onClose}>
      <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />

      {step === 'variant' && (
        <>
          <div>
            <h2 className="t-h6">Write a review</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Confirm the variant you own and how long you have used it.
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-default)',
              border: '2px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name}</span>
            <Badge>{product.category}</Badge>
          </div>
          <SelectDropdown
            label="Variant / SKU"
            value={variantName}
            onChange={setVariantName}
            options={product.variants.map(v => ({ value: v.name, label: `${v.name} (${v.sku})` }))}
          />
          <SelectDropdown
            label="Ownership duration"
            value={duration}
            onChange={setDuration}
            options={[
              { value: 'Under 3 months', label: 'Under 3 months' },
              { value: '3–6 months', label: '3–6 months' },
              { value: '6–12 months', label: '6–12 months' },
              { value: '1–2 years', label: '1–2 years' },
              { value: '2+ years', label: '2+ years' },
            ]}
          />
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('metrics')}>Start Review</Button>
          </div>
        </>
      )}

      {step === 'metrics' && (
        <>
          <div>
            <h2 className="t-h6">Rate the 4 core metrics</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Score based on real ownership — use + / − to adjust each rating.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(
              [
                ['buildQuality', 'Build Quality'],
                ['failureRate', 'Failure Rate (10 = zero failures)'],
                ['repairability', 'Repairability'],
                ['valueOverTime', 'Value Over Time'],
              ] as const
            ).map(([key, label]) => (
              <div
                key={key}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 14px',
                  border: '2px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--surface-page)',
                }}
              >
                <div>
                  <div className="t-caption">{label}</div>
                  <div className="t-h6" style={{ fontWeight: 500 }}>{scores[key]}/10</div>
                </div>
                <div className="dk-btn-group">
                  <button type="button" className="dk-btn-group__item" aria-label={`Increase ${label}`} onClick={() => adjustScore(key, 1)}>
                    <Plus size={14} />
                  </button>
                  <button type="button" className="dk-btn-group__item" aria-label={`Decrease ${label}`} onClick={() => adjustScore(key, -1)}>
                    <Minus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('variant')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('claimed')}>Next</Button>
          </div>
        </>
      )}

      {step === 'claimed' && (
        <>
          <div>
            <h2 className="t-h6">Claimed vs. reality specs</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Pick a 1-click verdict and optionally add real-world context.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {product.specs.slice(0, 3).map(sp => {
              const cur = verdicts[sp.id] || { verdict: 'Matches', note: '' };
              return (
                <div
                  key={sp.id}
                  style={{
                    background: 'var(--surface-default)',
                    border: '2px solid var(--border-default)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--text-heading)' }}>{sp.label}</span>
                    <span className="t-caption">Claimed: {sp.claimed}</span>
                  </div>
                  <ButtonGroup
                    fullWidth
                    value={cur.verdict}
                    onChange={val => setVerdicts(prev => ({ ...prev, [sp.id]: { ...cur, verdict: val as SpecVerdict } }))}
                    options={[
                      { value: 'Matches', label: 'Matches' },
                      { value: 'Overstated', label: 'Overstated' },
                      { value: 'Exceeds', label: 'Exceeds' },
                    ]}
                  />
                  <input
                    className="dk-input"
                    style={{ height: 36 }}
                    value={cur.note}
                    onChange={e => setVerdicts(prev => ({ ...prev, [sp.id]: { ...cur, note: e.target.value } }))}
                    placeholder={`Optional context — e.g. ${sp.reality}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('metrics')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('written')}>Next</Button>
          </div>
        </>
      )}

      {step === 'written' && (
        <>
          <div>
            <h2 className="t-h6">Written review</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Summarize standout pros, cons, and what broke or held up.
            </p>
          </div>
          <Input label="Top pro" value={pro} onChange={setPro} placeholder="e.g. Easy SSD swap, zero hinge creak" />
          <Input label="Top con" value={con} onChange={setCon} placeholder="e.g. Battery falls short of 14-hr claim" />
          <TextArea
            label="Firsthand notes"
            value={body}
            onChange={setBody}
            placeholder="Share longevity notes, repairs done, or quirks after months of use..."
          />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('claimed')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('photos')}>Next</Button>
          </div>
        </>
      )}

      {step === 'photos' && (
        <>
          <div>
            <h2 className="t-h6">Add photos (optional)</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Photos of wear, hinges, or internals help other buyers verify durability.
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-default)',
              border: '2px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span className="t-body-sm">Add firsthand photos of wear, ports, or internals</span>
            <Button variant="outline" size="sm" onClick={() => setPhotosCount(c => Math.min(6, c + 1))}>
              <Upload size={14} />
              Add Sample Photo ({photosCount}/6)
            </Button>
          </div>
          {photosCount > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {Array.from({ length: photosCount }).map((_, i) => (
                <div key={i} className="dk-rcard__thumb">Photo {i + 1}</div>
              ))}
            </div>
          )}
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('written')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('preview')}>Preview Review</Button>
          </div>
        </>
      )}

      {step === 'preview' && (
        <>
          <div>
            <h2 className="t-h6">Preview your review</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Check your scores and notes before publishing to the product page.
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-default)',
              border: '2px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name} · {variantName}</span>
              <Badge>{avg} avg</Badge>
            </div>
            <span className="t-body-sm">
              Build {scores.buildQuality}/10 · Failure {scores.failureRate}/10 · Repair {scores.repairability}/10 · Value {scores.valueOverTime}/10
            </span>
            <span className="t-body-sm">Ownership: {duration} · {photosCount} photos attached</span>
            {pro && <span className="t-body-sm">+ {pro}</span>}
            {con && <span className="t-body-sm">− {con}</span>}
          </div>
          <label className="dk-choice">
            <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />
            <span>I confirm this review is based on my own firsthand ownership.</span>
          </label>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('photos')}>Back</Button>
            <Button variant="fill" disabled={!confirmed} onClick={handlePublish}>Submit Review</Button>
          </div>
        </>
      )}

      {step === 'submit' && (
        <>
          <div>
            <h2 className="t-h5">Review published</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              Your firsthand review is live and now factored into Docket's product scores.
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-success)',
              border: '2px solid var(--border-success)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name}</span>
            <Badge tone="success">Published</Badge>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>View on Product Page</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};
