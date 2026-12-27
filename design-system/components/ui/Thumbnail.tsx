import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { Button } from './Button';
import './DocketPrimitives.css';

/**
 * Docket `Thumbnail` (Figma: 346:1379 — COMPONENT_SET)
 *
 * Variants (9):
 * - `aspectRatio`: `'16:9'` | `'4:3'` | `'1:1'`
 * - `status`: `'filled'` | `'hover'` (`border/action-hover`) | `'upload'` (centered Outline Button + Upload icon)
 */
export interface ThumbnailProps {
  src?: string;
  alt: string;
  glyph?: string;
  tint?: string;
  size?: 'sm' | 'md' | 'lg';
  aspectRatio?: '16:9' | '4:3' | '1:1';
  status?: 'filled' | 'hover' | 'upload';
  uploadLabel?: string;
  onClick?: () => void;
  onUpload?: () => void;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  src,
  alt,
  glyph,
  tint,
  size = 'md',
  aspectRatio,
  status = 'filled',
  uploadLabel = 'Upload',
  onClick,
  onUpload,
}) => {
  const ratioClass =
    aspectRatio === '16:9'
      ? 'dk-thumb--ratio-16-9'
      : aspectRatio === '4:3'
        ? 'dk-thumb--ratio-4-3'
        : aspectRatio === '1:1'
          ? 'dk-thumb--ratio-1-1'
          : `dk-thumb--${size}`;

  const [imgFailed, setImgFailed] = useState(false);

  const isUpload = status === 'upload';
  const isHover = status === 'hover';
  const showImage = Boolean(src) && !imgFailed;

  const resolvedTint =
    !tint || tint.toUpperCase() === '#F4F4F5'
      ? 'var(--surface-default-secondary)'
      : tint;

  return (
    <div
      className={`dk-thumb ${ratioClass} ${isUpload ? 'dk-thumb--upload' : ''} ${isHover ? 'is-hover' : ''} ${!isUpload && onClick ? 'is-clickable' : ''}`}
      style={{ background: resolvedTint }}
      role={!isUpload && onClick ? 'button' : undefined}
      tabIndex={!isUpload && onClick ? 0 : undefined}
      aria-label={alt}
      onClick={!isUpload ? onClick : undefined}
      onKeyDown={
        !isUpload && onClick
          ? e => {
              if (e.key === 'Enter' || e.key === ' ') onClick();
            }
          : undefined
      }
    >
      {isUpload ? (
        <Button
          variant="outline"
          iconLeft={<Upload size={16} />}
          onClick={onUpload ?? onClick}
        >
          {uploadLabel}
        </Button>
      ) : showImage ? (
        <img src={src} alt={alt} className="dk-thumb__img" onError={() => setImgFailed(true)} />
      ) : (
        <span className="dk-thumb__glyph">{glyph || alt.slice(0, 4).toUpperCase()}</span>
      )}
    </div>
  );
};
