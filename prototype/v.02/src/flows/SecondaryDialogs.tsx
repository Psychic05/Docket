import React, { useState } from 'react';
import { Product, ProductReview, ProductVariant } from '../types/docket';
import { Badge, Button, DialogShell, Input, ProgressBar, SelectDropdown, TextArea } from '../components/ui/DocketPrimitives';

/* --- ADD VARIANT DIALOG --- */
export const AddVariantDialog: React.FC<{
  product: Product;
  onClose: () => void;
  onAddVariant: (variant: ProductVariant) => void;
}> = ({ product, onClose, onAddVariant }) => {
  const [step, setStep] = useState<'sku' | 'specs' | 'done'>('sku');
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState(String(product.price));
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    onAddVariant({
      id: 'var-' + Date.now(),
      name: name.trim() || '32GB / 1TB Edition',
      sku: sku.trim() || 'SKU-2026',
      price: parseInt(price.replace(/[^0-9]/g, ''), 10) || product.price,
      notes: notes.trim() || undefined,
    });
    setStep('done');
  };

  return (
    <DialogShell size="md" onClose={onClose}>
      <ProgressBar label={step === 'sku' ? 'Step 1 of 2 · 50%' : step === 'specs' ? 'Step 2 of 2 · 90%' : 'Complete · 100%'} percent={step === 'sku' ? 50 : 100} />
      {step === 'sku' && (
        <>
          <div>
            <h2 className="t-h6">Add a product variant</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Parent details for {product.name} are inherited automatically.
            </p>
          </div>
          <Input label="Variant name" value={name} onChange={setName} placeholder="e.g. 32GB RAM · 1TB SSD (Matte)" />
          <Input label="Model / SKU code" value={sku} onChange={setSku} placeholder="e.g. 21KC0099US" />
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('specs')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'specs' && (
        <>
          <div>
            <h2 className="t-h6">Variant-specific differences</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>Only list what differs from the base model.</p>
          </div>
          <Input label="Launch price (USD)" value={price} onChange={setPrice} placeholder="1499" />
          <TextArea label="Key differences" value={notes} onChange={setNotes} placeholder="Higher RAM, regional keyboard, matte display..." />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('sku')}>Back</Button>
            <Button variant="fill" onClick={handleSave}>Publish Variant</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <h2 className="t-h5">Variant added</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
            The new SKU is now selectable on {product.name}.
          </p>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

/* --- REPORT PRODUCT SPEC DIALOG --- */
export const ReportProductDialog: React.FC<{
  product: Product;
  onClose: () => void;
  onSubmitted: () => void;
}> = ({ product, onClose, onSubmitted }) => {
  const [step, setStep] = useState<'issue' | 'evidence' | 'done'>('issue');
  const [spec, setSpec] = useState(product.specs[0]?.label || 'Battery life');
  const [reason, setReason] = useState('Wrong manufacturer spec');
  const [correction, setCorrection] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');

  return (
    <DialogShell size="sm" onClose={onClose}>
      {step === 'issue' && (
        <>
          <div>
            <h2 className="t-h6">Report product spec</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Flag an inaccurate spec or listing issue on {product.name}.
            </p>
          </div>
          <SelectDropdown
            label="Which spec is inaccurate?"
            value={spec}
            onChange={setSpec}
            options={product.specs.map(s => ({ value: s.label, label: `${s.label} (${s.claimed})` }))}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Wrong manufacturer spec', 'Outdated / revised hardware SKU', 'Duplicate product listing', 'Other listing error'].map(r => (
              <label key={r} className="dk-choice">
                <input type="radio" name="spec-reason" checked={reason === r} onChange={() => setReason(r)} />
                <span>{r}</span>
              </label>
            ))}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('evidence')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'evidence' && (
        <>
          <h2 className="t-h6">Add correction details</h2>
          <Input label="Suggested correction" value={correction} onChange={setCorrection} placeholder="e.g. Official spec sheet lists 11 hrs" />
          <Input label="Source URL (optional)" value={sourceUrl} onChange={setSourceUrl} placeholder="https://..." />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('issue')}>Back</Button>
            <Button variant="fill" onClick={() => { setStep('done'); onSubmitted(); }}>Submit Report</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <h2 className="t-h5">Report submitted</h2>
          <div style={{ background: 'var(--surface-warning)', border: '2px solid var(--border-warning)', borderRadius: 'var(--radius-lg)', padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="t-body-sm" style={{ fontWeight: 500 }}>{spec}</span>
            <Badge tone="warning">Under Review</Badge>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

/* --- REPORT REVIEW DIALOG --- */
export const ReportReviewDialog: React.FC<{
  review: ProductReview;
  onClose: () => void;
  onSubmitted: () => void;
}> = ({ review, onClose, onSubmitted }) => {
  const [step, setStep] = useState<'reason' | 'done'>('reason');
  const [reason, setReason] = useState('Not firsthand ownership');
  const [note, setNote] = useState('');

  return (
    <DialogShell size="sm" onClose={onClose}>
      {step === 'reason' && (
        <>
          <div>
            <h2 className="t-h6">Report review</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Flagging review by {review.handle}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Not firsthand ownership', 'Spam or promotional content', 'Harassment or abusive language', 'Wrong product / off-topic'].map(r => (
              <label key={r} className="dk-choice">
                <input type="radio" name="rev-reason" checked={reason === r} onChange={() => setReason(r)} />
                <span>{r}</span>
              </label>
            ))}
          </div>
          <TextArea label="Additional context (optional)" value={note} onChange={setNote} placeholder="Why does this violate Docket guidelines?" rows={3} />
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => { setStep('done'); onSubmitted(); }}>Submit Report</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <h2 className="t-h5">Report submitted</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
            Moderators will inspect this review shortly.
          </p>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

/* --- REPLY TO REVIEW DIALOG --- */
export const ReplyDialog: React.FC<{
  review: ProductReview;
  onClose: () => void;
  onPostReply: (body: string) => void;
}> = ({ review, onClose, onPostReply }) => {
  const [body, setBody] = useState('');
  const [posted, setPosted] = useState(false);

  const handleSubmit = () => {
    if (!body.trim()) return;
    onPostReply(body.trim());
    setPosted(true);
  };

  return (
    <DialogShell size="md" onClose={onClose}>
      {!posted ? (
        <>
          <div>
            <h2 className="t-h6">Reply to {review.handle}</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Ask a follow-up question or share a related ownership tip.
            </p>
          </div>
          <div style={{ background: 'var(--surface-default)', border: '2px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: 10 }}>
            <span className="t-body-sm" style={{ color: 'var(--text-caption)' }}>"{review.pro}"</span>
          </div>
          <TextArea label="Your reply" value={body} onChange={setBody} placeholder="Write a helpful follow-up or question..." />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button variant="fill" disabled={!body.trim()} onClick={handleSubmit}>Post Reply</Button>
          </div>
        </>
      ) : (
        <>
          <h2 className="t-h5">Reply posted</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
            Your reply is now live under {review.handle}'s review.
          </p>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};
