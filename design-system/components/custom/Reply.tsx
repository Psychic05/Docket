import React, { useState } from 'react';
import { ProductReview } from '../../types/docket';
import { Button, DialogShell, TextArea } from '../ui';

export interface ReplyProps {
  review: ProductReview;
  onClose: () => void;
  onPostReply: (body: string) => void;
}

export const Reply: React.FC<ReplyProps> = ({ review, onClose, onPostReply }) => {
  const [body, setBody] = useState('');
  const [posted, setPosted] = useState(false);

  const handleSubmit = () => {
    if (!body.trim()) return;
    onPostReply(body.trim());
    setPosted(true);
  };

  return (
    <DialogShell flow="reply" onClose={onClose}>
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

export const ReplyDialog = Reply;
