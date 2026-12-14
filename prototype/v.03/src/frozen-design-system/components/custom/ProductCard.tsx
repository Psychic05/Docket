import React from 'react';
import { Bookmark } from 'lucide-react';
import { Product } from '../../types/docket';
import { Button, IconButton, ProsCons } from '../ui';
import './CustomComponents.css';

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
      <div
        className="dk-pcard__thumb"
        style={{ background: product.imageTint }}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={e => { if (e.key === 'Enter') onOpen(); }}
        aria-label={`Open ${product.name}`}
      >
        <span className="dk-pcard__glyph">{product.imageGlyph}</span>
        <span className="t-caption" style={{ fontSize: 11 }}>{product.brand} · {product.releaseYear}</span>
      </div>

      <div className="dk-pcard__body">
        <div className="dk-pcard__header">
          <div className="dk-pcard__title-stack">
            <button type="button" className="dk-pcard__title" onClick={onOpen}>
              {product.name}
            </button>
            <div className="dk-pcard__meta">
              ${product.price.toLocaleString()} · {product.docketScore}/100 · {reviewCount} reviews
            </div>
          </div>
          <IconButton
            variant="transparent"
            active={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark product'}
            onClick={onToggleBookmark}
            style={{ color: 'var(--icon-action)' }}
          >
            <Bookmark size={22} fill={isBookmarked ? 'currentColor' : 'none'} />
          </IconButton>
        </div>

        <ProsCons pro={product.topPro} con={product.topCon} padding="none" />

        <div className="dk-pcard__footer">
          <Button
            variant={isCompared ? 'fill' : 'outline'}
            onClick={onToggleCompare}
          >
            {isCompared ? 'Compared ✓' : 'Compare'}
          </Button>
        </div>
      </div>
    </article>
  );
};
