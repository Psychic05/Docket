import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';
import './DocketPrimitives.css';

export type DialogFlowPreset =
  | 'signup'
  | 'onboarding'
  | 'add-product'
  | 'review'
  | 'add-variant'
  | 'report-product'
  | 'report-review'
  | 'reply';

export interface DialogShellProps {
  size?: 'sm' | 'md' | 'lg';
  /** Locks fixed Figma width & height across all steps in a multi-step flow. */
  flow?: DialogFlowPreset;
  onClose: () => void;
  children: React.ReactNode;
}

export const DialogShell: React.FC<DialogShellProps> = ({
  size = 'md',
  flow,
  onClose,
  children,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const sizeClass = flow ? `dk-dialog--flow-${flow}` : `dk-dialog--${size}`;

  return (
    <div className="dk-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dk-dialog ${sizeClass}`} role="dialog" aria-modal="true">
        <IconButton
          variant="transparent"
          className="dk-dialog__close"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={18} />
        </IconButton>
        {children}
      </div>
    </div>
  );
};
