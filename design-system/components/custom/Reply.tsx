import React, { useState } from 'react';
import { ProductReview } from '../../types/docket';
import { Button, DialogShell, InfoCard, TextArea } from '../ui';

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
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h6">Reply to {review.handle}</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Ask a follow-up question or share a related ownership tip.
              </p>
            </div>
            <div className="dk-flow-body">
              <InfoCard inline type="info" tone="default" message={`"${review.pro}"`} />
              <TextArea label="Your reply" value={body} onChange={setBody} placeholder="Write a helpful follow-up or question..." />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button variant="fill" disabled={!body.trim()} onClick={handleSubmit}>Post Reply</Button>
          </div>
        </>
      ) : (
        <>
          <div className="dk-flow-content">
            <div className="dk-flow-header dk-flow-header--tight">
              <h2 className="t-h5">Reply posted</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Your reply is now live under {review.handle}'s review.
              </p>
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

export const ReplyDialog = Reply;
