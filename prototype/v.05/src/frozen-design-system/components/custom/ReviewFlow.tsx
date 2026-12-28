import React, { useState } from 'react';
import { Minus, Plus, Upload } from 'lucide-react';
import { Product, ProductReview, SpecVerdict, UserProfile } from '../../types/docket';
import { Badge, Button, ButtonGroup, CheckboxLabel, DialogShell, Dropdown, Field, InfoCard, Input, ProgressBar, TextArea } from '../ui';

type RevStep = 'variant' | 'metrics' | 'claimed' | 'written' | 'photos' | 'preview' | 'submit';

export interface ReviewFlowProps {
  product: Product;
  initialVariant?: string;
  initialReview?: ProductReview;
  user: UserProfile;
  onClose: () => void;
  onSubmitReview: (review: ProductReview) => void;
}

export const ReviewFlow: React.FC<ReviewFlowProps> = ({
  product,
  initialVariant,
  initialReview,
  user,
  onClose,
  onSubmitReview,
}) => {
  const [step, setStep] = useState<RevStep>('variant');
  const [variantName, setVariantName] = useState(initialReview?.variantName || initialVariant || product.variants[0]?.name || 'Base');
  const [duration, setDuration] = useState(initialReview?.ownershipDuration || '6–12 months');
  const [issueFaced, setIssueFaced] = useState(initialReview?.issueFaced || '');
  const [repairDifficulty, setRepairDifficulty] = useState<'No repairs yet' | 'Easy DIY' | 'Pro Shop' | 'Glued / Unfixable'>(
    initialReview?.repairDifficulty || 'No repairs yet'
  );
  const [repairCost, setRepairCost] = useState(initialReview?.repairCost || '');
  const [workload, setWorkload] = useState<'Light use' | 'Daily commute' | 'Heavy workload'>(
    initialReview?.workload || 'Daily commute'
  );
  const [scores, setScores] = useState(
    initialReview?.scores || {
      monetaryRepairValue: 8,
      fixSpeed: 8,
      repairSafety: 8,
      repairSimplicity: 8,
    }
  );
  const [verdicts, setVerdicts] = useState<Record<string, { verdict: SpecVerdict; note: string }>>(
    Object.fromEntries(product.specs.slice(0, 3).map(s => [s.id, { verdict: s.verdict, note: '' }]))
  );
  const [pro, setPro] = useState(initialReview?.pro || '');
  const [con, setCon] = useState(initialReview?.con || '');
  const [body, setBody] = useState(initialReview?.body || '');
  const [photosCount, setPhotosCount] = useState(initialReview?.photosCount || 0);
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
      id: initialReview?.id || 'rev-' + Date.now(),
      productId: product.id,
      variantName,
      author: user.name,
      handle: user.handle,
      tier: user.tier || 2,
      ownershipDuration: duration,
      date: 'Dec 16, 2026',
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
      issueFaced: issueFaced.trim() || undefined,
      repairDifficulty,
      repairCost: repairCost.trim() || undefined,
      workload,
      replies: initialReview?.replies || [],
    };
    onSubmitReview(newRev);
    setStep('submit');
  };

  return (
    <DialogShell flow="review" onClose={onClose}>
      {step === 'variant' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h5">{initialReview ? 'Update your review' : 'Write a review'}</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Confirm the variant you own, how long you've used it, and any issues faced.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <InfoCard inline type="info" tone="default">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name}</span>
                  <Badge>{product.category}</Badge>
                </div>
              </InfoCard>
              <Dropdown
                label="Variant / SKU"
                value={variantName}
                onChange={setVariantName}
                options={product.variants.map(v => ({ value: v.name, label: `${v.name} (${v.sku})` }))}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Dropdown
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
                <Dropdown
                  label="Workload"
                  value={workload}
                  onChange={v => setWorkload(v as 'Light use' | 'Daily commute' | 'Heavy workload')}
                  options={[
                    { value: 'Light use', label: 'Light use' },
                    { value: 'Daily commute', label: 'Daily commute' },
                    { value: 'Heavy workload', label: 'Heavy workload' },
                  ]}
                />
              </div>
              <Input
                label="Issue Faced"
                value={issueFaced}
                onChange={setIssueFaced}
                placeholder="Unexpected problems? (optional — e.g. Hinge crack, Battery swell)"
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 12 }}>
                <Dropdown
                  label="Repair Difficulty"
                  value={repairDifficulty}
                  onChange={v => setRepairDifficulty(v as 'No repairs yet' | 'Easy DIY' | 'Pro Shop' | 'Glued / Unfixable')}
                  options={[
                    { value: 'No repairs yet', label: 'No repairs yet' },
                    { value: 'Easy DIY', label: 'Easy DIY' },
                    { value: 'Pro Shop', label: 'Pro Shop' },
                    { value: 'Glued / Unfixable', label: 'Glued / Unfixable' },
                  ]}
                />
                <Input
                  label="Repair Cost"
                  value={repairCost}
                  onChange={setRepairCost}
                  placeholder="e.g. $28"
                />
              </div>
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('metrics')}>Start Review</Button>
          </div>
        </>
      )}

      {step === 'metrics' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Rate the 4 core metrics</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Score based on real ownership (10 = best / easiest, 1 = worst / hardest) — use − / + to adjust.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--10">
              {(
                [
                  ['monetaryRepairValue', 'Monetary Repair Value', '10 = affordable parts vs. replacement cost'],
                  ['fixSpeed', 'Fix Speed', '10 = fast repair with minimal downtime'],
                  ['repairSafety', 'Repair Safety', '10 = low risk of bricking or damage'],
                  ['repairSimplicity', 'Repair Simplicity', '10 = basic household tools, low complexity'],
                ] as const
              ).map(([key, label, hint]) => (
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
                    <div className="t-caption" title={hint}>{label}</div>
                    <div className="t-h6" style={{ fontWeight: 500 }}>{scores[key]}/10</div>
                  </div>
                  <div className="dk-btn-group">
                    <button type="button" className="dk-btn-group__item" aria-label={`Decrease ${label}`} onClick={() => adjustScore(key, -1)}>
                      <Minus size={14} />
                    </button>
                    <button type="button" className="dk-btn-group__item" aria-label={`Increase ${label}`} onClick={() => adjustScore(key, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('variant')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('claimed')}>Next</Button>
          </div>
        </>
      )}

      {step === 'claimed' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Claimed vs. reality specs</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Pick a 1-click verdict and optionally add real-world context.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              {product.specs.slice(0, 3).map(sp => {
                const cur = verdicts[sp.id] || { verdict: 'Matches', note: '' };
                return (
                  <div
                    key={sp.id}
                    style={{
                      background: 'var(--surface-default-secondary)',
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
                        { value: 'Overstated', label: 'Worse' },
                        { value: 'Matches', label: 'Matches' },
                        { value: 'Exceeds', label: 'Better' },
                      ]}
                    />
                    <Field
                      value={cur.note}
                      onChange={val => setVerdicts(prev => ({ ...prev, [sp.id]: { ...cur, note: val } }))}
                      placeholder={`Optional context — e.g. ${sp.reality}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('metrics')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('written')}>Next</Button>
          </div>
        </>
      )}

      {step === 'written' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Written review</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Summarize standout pros, cons, and what broke or held up.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <Input label="Top pro" value={pro} onChange={setPro} placeholder="e.g. Easy SSD swap, zero hinge creak" />
              <Input label="Top con" value={con} onChange={setCon} placeholder="e.g. Battery falls short of 14-hr claim" />
              <TextArea
                label="Firsthand notes"
                value={body}
                onChange={setBody}
                placeholder="Share longevity notes, repairs done, or quirks after months of use..."
              />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('claimed')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('photos')}>Next</Button>
          </div>
        </>
      )}

      {step === 'photos' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Add photos (optional)</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Photos of wear, hinges, or internals help other buyers verify durability.
              </p>
            </div>
            <div className="dk-flow-body">
              <div
                style={{
                  background: 'var(--surface-default-secondary)',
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
                <Button variant="outline" onClick={() => setPhotosCount(c => Math.min(6, c + 1))}>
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
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('written')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('preview')}>Preview Review</Button>
          </div>
        </>
      )}

      {step === 'preview' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Preview your review</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Check your scores and notes before publishing to the product page.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--20">
              <InfoCard inline type="info" tone="default">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name} · {variantName}</span>
                </div>
                <span className="t-body-sm">
                  Value {scores.monetaryRepairValue}/10 · Speed {scores.fixSpeed}/10 · Safety {scores.repairSafety}/10 · Simplicity {scores.repairSimplicity}/10
                </span>
                <span className="t-body-sm">Ownership: {duration} · {photosCount} photos attached</span>
                {pro && <span className="t-body-sm">+ {pro}</span>}
                {con && <span className="t-body-sm">− {con}</span>}
              </InfoCard>
              <CheckboxLabel
                checked={confirmed}
                onChange={setConfirmed}
                label="I confirm this review is based on my own firsthand ownership."
              />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('photos')}>Back</Button>
            <Button variant="fill" disabled={!confirmed} onClick={handlePublish}>Submit Review</Button>
          </div>
        </>
      )}

      {step === 'submit' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h5">Review published</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Your firsthand review is live and now factored into Docket's product scores.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <InfoCard inline type="info" tone="success">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{product.name}</span>
                  <Badge tone="success">Published</Badge>
                </div>
              </InfoCard>
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>View on Product Page</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const ReviewDialog = ReviewFlow;
