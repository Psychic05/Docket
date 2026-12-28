import React from 'react';
import { X } from 'lucide-react';
import { IconButton, Tag, Thumbnail } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Comparison Header` (Figma: 856:9973 — Custom Component, Page 856:9957)
 *
 * Used at the top of each column in the Compare Models table:
 * - Top row: Product Name + Product Variant on left, Close (`X`) IconButton on right
 * - Middle: 16:9 Thumbnail
 * - Bottom row: Product Price (`H6`) + `{reviewCount} Reviews` caption on left, `Owned` Tag on right
 */
export interface ComparisonHeaderProps {
  name: string;
  variantName: string;
  price: number;
  reviewCount: number;
  imageUrl?: string;
  imageGlyph?: string;
  imageTint?: string;
  isOwned: boolean;
  onToggleOwned: () => void;
  onRemove: () => void;
  onOpen?: () => void;
}

export const ComparisonHeader: React.FC<ComparisonHeaderProps> = ({
  name,
  variantName,
  price,
  reviewCount,
  imageUrl,
  imageGlyph,
  imageTint,
  isOwned,
  onToggleOwned,
  onRemove,
  onOpen,
}) => {
  return (
    <div className="dk-comp-header">
      <div className="dk-comp-header__top">
        <div className="dk-comp-header__title-stack">
          {onOpen ? (
            <button type="button" className="dk-comp-header__name" onClick={onOpen}>
              {name}
            </button>
          ) : (
            <span className="dk-comp-header__name">{name}</span>
          )}
          <span className="t-caption dk-comp-header__variant">{variantName}</span>
        </div>
        <IconButton
          variant="transparent"
          aria-label={`Remove ${name} from compare`}
          onClick={onRemove}
        >
          <X size={18} />
        </IconButton>
      </div>

      <Thumbnail
        aspectRatio="16:9"
        src={imageUrl}
        alt={name}
        glyph={imageGlyph}
        tint={imageTint}
        onClick={onOpen}
      />

      <div className="dk-comp-header__bottom">
        <div className="dk-comp-header__price-stack">
          <span className="t-h6">${price.toLocaleString()}</span>
          <span className="t-caption">{reviewCount} Reviews</span>
        </div>
        <Tag label="Owned" selected={isOwned} onClick={onToggleOwned} />
      </div>
    </div>
  );
};
