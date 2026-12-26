import React, { useEffect, useId, useRef } from 'react';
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

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const DialogShell: React.FC<DialogShellProps> = ({
  size = 'md',
  flow,
  onClose,
  children,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialogEl = dialogRef.current;

    // Auto-wire aria-labelledby to the first heading inside the dialog
    const heading = dialogEl?.querySelector('h1, h2, h3');
    if (heading && !heading.id) {
      heading.id = titleId;
    }

    // Move initial focus inside dialog
    const focusables = dialogEl?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusables && focusables.length > 0) {
      focusables[0].focus();
    } else {
      dialogEl?.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogEl) {
        const items = Array.from(dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus();
    };
  }, [onClose, titleId]);

  const sizeClass = flow ? `dk-dialog--flow-${flow}` : `dk-dialog--${size}`;

  return (
    <div className="dk-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        ref={dialogRef}
        className={`dk-dialog ${sizeClass}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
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
