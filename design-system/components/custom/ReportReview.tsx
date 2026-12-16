import React, { useState } from 'react';
import { ProductReview } from '../../types/docket';
import { Button, DialogShell, InfoCard, RadioButtonLabel, TextArea } from '../ui';

export interface ReportReviewProps {
  review: ProductReview;
  onClose: () => void;
  onSubmitted: () => void;
}

export const ReportReview: React.FC<ReportReviewProps> = ({ review, onClose, onSubmitted }) => {
  const [step, setStep] = useState<'reason' | 'context' | 'done'>('reason');
  const [reason, setReason] = useState('Not firsthand ownership');
  const [note, setNote] = useState('');

  return (
    <DialogShell flow="report-review" onClose={onClose}>
      {step === 'reason' && (
        <>
          <div>
            <h2 className="t-h6">Report review</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Why are you flagging this review?
            </p>
          </div>
          <InfoCard
            inline
            type="info"
            tone="default"
            title={`Review by ${review.handle}`}
            message={`"${review.body.slice(0, 88)}${review.body.length > 88 ? '…' : ''}"`}
          />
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
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('context')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'context' && (
        <>
          <div>
            <h2 className="t-h6">Additional context</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Optional note to help moderators review your report.
            </p>
          </div>
          <TextArea label="Details (optional)" value={note} onChange={setNote} placeholder="Share why this review violates Docket guidelines..." rows={4} />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('reason')}>Back</Button>
            <Button variant="fill" onClick={() => { setStep('done'); onSubmitted(); }}>Submit Report</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <div>
            <h2 className="t-h5">Report submitted</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Thank you for helping keep Docket reviews trustworthy.
            </p>
          </div>
          <InfoCard
            inline
            type="info"
            tone="warning"
            title="Flagged review queued"
            pillLabel="Under Review"
            pillTone="warning"
            message="Our moderation queue will inspect this review shortly."
          />
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const ReportReviewDialog = ReportReview;
