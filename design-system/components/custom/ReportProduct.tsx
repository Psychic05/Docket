import React, { useState } from 'react';
import { Product } from '../../types/docket';
import { Badge, Button, DialogShell, Dropdown, Input, RadioButtonLabel } from '../ui';

export interface ReportProductProps {
  product: Product;
  onClose: () => void;
  onSubmitted: () => void;
}

export const ReportProduct: React.FC<ReportProductProps> = ({ product, onClose, onSubmitted }) => {
  const [step, setStep] = useState<'issue' | 'evidence' | 'done'>('issue');
  const [spec, setSpec] = useState(product.specs[0]?.label || 'Battery life');
  const [reason, setReason] = useState('Wrong manufacturer spec');
  const [correction, setCorrection] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');

  return (
    <DialogShell flow="report-product" onClose={onClose}>
      {step === 'issue' && (
        <>
          <div>
            <h2 className="t-h6">Report product spec</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Flag an inaccurate spec or listing issue on {product.name}.
            </p>
          </div>
          <Dropdown
            label="Which spec is inaccurate?"
            value={spec}
            onChange={setSpec}
            options={product.specs.map(s => ({ value: s.label, label: `${s.label} (${s.claimed})` }))}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Wrong manufacturer spec', 'Outdated / revised hardware SKU', 'Duplicate product listing', 'Other listing error'].map(r => (
              <RadioButtonLabel
                key={r}
                name="spec-reason"
                checked={reason === r}
                onChange={() => setReason(r)}
                label={r}
              />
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

export const ReportProductDialog = ReportProduct;
