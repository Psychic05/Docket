import React from 'react';
import { Info, X } from 'lucide-react';
import { Badge, BadgeTone } from './Badge';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { Link } from './Link';
import './DocketPrimitives.css';

/**
 * Docket `Info Card` (Figma: 573:4795 — COMPONENT_SET, renamed from Popup)
 *
 * Variants (10 = 2 Types × 5 Tones):
 * - `type`: `'snackbar'` (full notification w/ icon, close, link, dual buttons, countdown bar)
 *         | `'info'` (compact status/info callout card)
 * - `tone`: `'default' | 'info' | 'error' | 'success' | 'warning'`
 */
export type InfoCardType = 'snackbar' | 'info';
export type InfoCardTone = 'default' | 'info' | 'error' | 'success' | 'warning';

export interface InfoCardProps {
  type?: InfoCardType;
  tone?: InfoCardTone;
  title?: string;
  /** Optional Pill Badge rendered inside `type="info"` (Figma: `Pill#819:9`). */
  pillLabel?: string;
  pillTone?: BadgeTone;
  message?: string | null;
  linkLabel?: string;
  onLinkClick?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  /** 0–100 countdown bar width for `type="snackbar"`. */
  progressPercent?: number;
  /** Render inline (e.g. inside flows, cards, or Specimen) instead of fixed viewport overlay. */
  inline?: boolean;
  onDismiss?: () => void;
  children?: React.ReactNode;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  type = 'snackbar',
  tone = 'info',
  title,
  pillLabel,
  pillTone = 'default',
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
  children,
}) => {
  if (!message && !title && !children) return null;

  const toneClass = `dk-popup--tone-${tone}`;

  if (type === 'info') {
    return (
      <div
        className={`dk-popup dk-popup--info ${toneClass} ${inline ? 'dk-popup--inline' : ''}`.trim()}
        role="note"
      >
        {title && <div className="dk-popup__title">{title}</div>}
        {pillLabel && (
          <div>
            <Badge type="pill" tone={pillTone}>{pillLabel}</Badge>
          </div>
        )}
        {message && <p className="dk-popup__body">{message}</p>}
        {children}
      </div>
    );
  }

  return (
    <div
      className={`dk-popup dk-popup--snackbar ${toneClass} ${inline ? 'dk-popup--inline' : 'dk-popup--fixed'}`.trim()}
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
              variant="secondary"
              aria-label="Dismiss"
              onClick={onDismiss}
              className="dk-popup__close"
            >
              <X size={16} />
            </IconButton>
          )}
        </div>

        {message && <p className="dk-popup__body">{message}</p>}
        {children}

        {linkLabel && (
          <div className="dk-popup__link-row">
            <Link variant={tone === 'info' ? 'action' : 'default'} onClick={onLinkClick}>
              {linkLabel}
            </Link>
          </div>
        )}

        {(secondaryActionLabel || primaryActionLabel) && (
          <div className="dk-popup__actions">
            {secondaryActionLabel && (
              <Button variant={tone === 'info' ? 'outline' : 'secondary'} onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            )}
            {primaryActionLabel && (
              <Button variant={tone === 'info' ? 'fill' : 'secondary'} onClick={onPrimaryAction}>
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
