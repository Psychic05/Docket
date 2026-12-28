import React, { useState } from 'react';
import { Product } from '../../types/docket';
import { Button, DialogShell, Dropdown, InfoCard, Input, RadioButtonLabel, TextArea } from '../ui';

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
  const [notes, setNotes] = useState('');

  return (
    <DialogShell flow="report-product" onClose={onClose}>
      {step === 'issue' && (
        <>
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h6">Report product spec</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Flag an inaccurate spec or listing issue on {product.name}.
              </p>
            </div>
            <div className="dk-flow-body">
              <Dropdown
                label="Which spec is inaccurate?"
                value={spec}
                onChange={setSpec}
                options={product.specs.map(s => ({ value: s.label, label: `${s.label} (${s.claimed})` }))}
              />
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
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('evidence')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'evidence' && (
        <>
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h6">Add correction details</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Share the accurate value and a source link if available.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <Input label="Suggested correction" value={correction} onChange={setCorrection} placeholder="e.g. Official spec sheet lists 11 hrs" />
              <Input label="Source URL (optional)" value={sourceUrl} onChange={setSourceUrl} placeholder="https://..." />
              <TextArea label="Additional notes (optional)" value={notes} onChange={setNotes} placeholder="Explain what changed or link a teardown/spec sheet..." />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('issue')}>Back</Button>
            <Button variant="fill" onClick={() => { setStep('done'); onSubmitted(); }}>Submit Report</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h5">Report submitted</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Thanks for keeping Docket's product specs accurate.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <InfoCard
                inline
                type="info"
                tone="warning"
                title={spec}
                pillLabel="Under Review"
                pillTone="warning"
                message={`Flagged as "${reason}" on ${product.name}.`}
              />
            </div>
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
