import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';
import './DocketPrimitives.css';

export interface DialogShellProps {
  size?: 'sm' | 'md' | 'lg';
  onClose: () => void;
  children: React.ReactNode;
}

export const DialogShell: React.FC<DialogShellProps> = ({ size = 'md', onClose, children }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="dk-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dk-dialog dk-dialog--${size}`} role="dialog" aria-modal="true">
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
