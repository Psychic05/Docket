import React from 'react';
import { Info, X } from 'lucide-react';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { Link } from './Link';
import './DocketPrimitives.css';

/**
 * Docket `Popup` (Figma: 573:4795 — COMPONENT_SET)
 *
 * Variants (2):
 * - `type="snackbar"`: Blue-tinted `surface/active` (#E8EDFB), `2px` `border/active` (#A5B8EF),
 *   8px radius, Info icon + blue Title + close ×, body copy, optional Action Link,
 *   centered Outline + Fill CTA buttons, and bottom countdown progress bar.
 * - `type="info"`: Compact blue-tinted info callout box (`surface/active` + `2px` `border/active`)
 *   with blue title + body text.
 */
export interface PopupProps {
  type?: 'snackbar' | 'info';
  title?: string;
  message: string | null;
  linkLabel?: string;
  onLinkClick?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  /** 0–100 countdown bar width for `type="snackbar"`. */
  progressPercent?: number;
  /** Render inline (e.g. inside Specimen or cards) instead of fixed viewport overlay. */
  inline?: boolean;
  onDismiss?: () => void;
}

export const Popup: React.FC<PopupProps> = ({
  type = 'snackbar',
  title,
  message,
  linkLabel,
  onLinkClick,
  secondaryActionLabel,
  onSecondaryAction,
  primaryActionLabel,
  onPrimaryAction,
  progressPercent,
  inline = false,
  onDismiss,
}) => {
  if (!message && !title) return null;

  if (type === 'info') {
    return (
      <div className={`dk-popup dk-popup--info ${inline ? 'dk-popup--inline' : ''}`} role="note">
        {title && <div className="dk-popup__title">{title}</div>}
        {message && <p className="dk-popup__body">{message}</p>}
      </div>
    );
  }

  return (
    <div
      className={`dk-popup dk-popup--snackbar ${inline ? 'dk-popup--inline' : 'dk-popup--fixed'}`}
      role="status"
    >
      <div className="dk-popup__inner">
        <div className="dk-popup__header">
          <div className="dk-popup__title-row">
            <Info size={18} className="dk-popup__info-icon" aria-hidden="true" />
            <span className="dk-popup__title">{title || 'Notification'}</span>
          </div>
          {onDismiss && (
            <IconButton
              variant="transparent"
              aria-label="Dismiss"
              onClick={onDismiss}
              className="dk-popup__close"
            >
              <X size={16} />
            </IconButton>
          )}
        </div>

        {message && <p className="dk-popup__body">{message}</p>}

        {linkLabel && (
          <div className="dk-popup__link-row">
            <Link
              type="action"
              onClick={onLinkClick}
            >
              {linkLabel}
            </Link>
          </div>
        )}

        {(secondaryActionLabel || primaryActionLabel) && (
          <div className="dk-popup__actions">
            {secondaryActionLabel && (
              <Button variant="outline" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            )}
            {primaryActionLabel && (
              <Button variant="fill" onClick={onPrimaryAction}>
                {primaryActionLabel}
              </Button>
            )}
          </div>
        )}
      </div>

      {typeof progressPercent === 'number' && (
        <div className="dk-popup__bar" aria-hidden="true">
          <div
            className="dk-popup__bar-fill"
            style={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const Snackbar = Popup;
