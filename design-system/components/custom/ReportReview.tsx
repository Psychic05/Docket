import React, { useState } from 'react';
import { ProductReview } from '../../types/docket';
import { Button, DialogShell, RadioButtonLabel, TextArea } from '../ui';

export interface ReportReviewProps {
  review: ProductReview;
  onClose: () => void;
  onSubmitted: () => void;
}

export const ReportReview: React.FC<ReportReviewProps> = ({ review, onClose, onSubmitted }) => {
  const [step, setStep] = useState<'reason' | 'done'>('reason');
  const [reason, setReason] = useState('Not firsthand ownership');
  const [note, setNote] = useState('');

  return (
    <DialogShell flow="report-review" onClose={onClose}>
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
              <RadioButtonLabel
                key={r}
                name="rev-reason"
                checked={reason === r}
                onChange={() => setReason(r)}
                label={r}
              />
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

export const ReportReviewDialog = ReportReview;
