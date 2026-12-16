import React from 'react';
import { Bookmark, Check } from 'lucide-react';
import { Product } from '../../types/docket';
import { Button, IconButton, ProsCons, Thumbnail } from '../ui';
import './CustomComponents.css';

/**
 * Docket `Product Card` (Figma: 459:11816 — COMPONENT_SET)
 *
 * Usage:
 * - Concise product summary in grids (`format="grid"`) or horizontal lists (`format="list"`).
 * - Composes atomic `Thumbnail` (`4:3` / `1:1`), `IconButton` (Bookmark), `ProsCons` (`padding="none"`),
 *   and `Button` (`variant="outline"` / `"fill"`).
 */
export interface ProductCardProps {
  product: Product;
  format?: 'grid' | 'list';
  isCompared: boolean;
  isBookmarked: boolean;
  reviewCount: number;
  onOpen: () => void;
  onToggleCompare: () => void;
  onToggleBookmark: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  format = 'grid',
  isCompared,
  isBookmarked,
  reviewCount,
  onOpen,
  onToggleCompare,
  onToggleBookmark,
}) => {
  return (
    <article className={`dk-pcard ${format === 'list' ? 'dk-pcard--list' : ''}`}>
      <Thumbnail
        aspectRatio={format === 'list' ? '1:1' : '4:3'}
        src={product.imageUrl}
        alt={product.name}
        glyph={product.imageGlyph}
        tint={product.imageTint}
        onClick={onOpen}
      />

      <div className="dk-pcard__body">
        <div className="dk-pcard__header">
          <div className="dk-pcard__title-stack">
            <button type="button" className="dk-pcard__title" onClick={onOpen}>
              {product.name}
            </button>
            <div className="dk-pcard__meta">
              ${product.price.toLocaleString()} · <strong style={{ fontWeight: 500, color: 'var(--text-body)' }}>{product.trueCostPerYear.split(' (')[0]}</strong>
            </div>
          </div>
          <IconButton
            variant="transparent"
            active={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark product'}
            onClick={onToggleBookmark}
          >
            <Bookmark size={22} fill={isBookmarked ? 'currentColor' : 'none'} />
          </IconButton>
        </div>

        <ProsCons pro={product.topPro} con={product.topCon} padding="none" />

        <div className="dk-pcard__meta">
          n = {product.verifiedOwners} verified owners · {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
        </div>

        <div className="dk-pcard__footer">
          <Button
            variant={isCompared ? 'fill' : 'outline'}
            iconRight={isCompared ? <Check size={16} strokeWidth={2} /> : undefined}
            onClick={onToggleCompare}
          >
            {isCompared ? 'Compared' : 'Compare'}
          </Button>
        </div>
      </div>
    </article>
  );
};
