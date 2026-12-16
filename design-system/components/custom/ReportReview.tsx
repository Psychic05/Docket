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
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h6">Report review</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Why are you flagging this review?
              </p>
            </div>
            <div className="dk-flow-body">
              <InfoCard
                inline
                type="info"
                tone="default"
                title={`Review by ${review.handle}`}
                message={`"${review.body.slice(0, 88)}${review.body.length > 88 ? '…' : ''}"`}
              />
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
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('context')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'context' && (
        <>
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h6">Additional context</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Optional note to help moderators review your report.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <TextArea label="Details (optional)" value={note} onChange={setNote} placeholder="Share why this review violates Docket guidelines..." rows={4} />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('reason')}>Back</Button>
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
                Thank you for helping keep Docket reviews trustworthy.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <InfoCard
                inline
                type="info"
                tone="warning"
                title="Flagged review queued"
                pillLabel="Under Review"
                pillTone="warning"
                message="Our moderation queue will inspect this review shortly."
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

export const ReportReviewDialog = ReportReview;
