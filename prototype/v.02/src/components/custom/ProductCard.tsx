import React from 'react';
import { Bookmark } from 'lucide-react';
import { Product } from '../../types/docket';
import { Button, IconButton } from '../ui/DocketPrimitives';
import './CustomComponents.css';

interface ProductCardProps {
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
      >
        <span className="dk-pcard__glyph">{product.imageGlyph}</span>
        <span className="t-caption">{product.brand} · {product.releaseYear}</span>
      </div>

      <div className="dk-pcard__body">
        <div className="dk-pcard__header">
          <div style={{ minWidth: 0 }}>
            <button type="button" className="dk-pcard__title" onClick={onOpen}>
              {product.name}
            </button>
            <div className="dk-pcard__meta">
              ${product.price.toLocaleString()} · {reviewCount} {reviewCount === 1 ? 'log' : 'logs'} · Score {product.docketScore}
            </div>
          </div>

          <IconButton
            variant="transparent"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark product'}
            onClick={onToggleBookmark}
            style={{ width: 28, height: 28, color: isBookmarked ? 'var(--text-heading)' : 'var(--icon-action)' }}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </IconButton>
        </div>

        {format === 'list' && (
          <div style={{ margin: '2px 0 4px' }}>
            <Button variant={isCompared ? 'fill' : 'outline'} size="sm" onClick={onToggleCompare}>
              {isCompared ? 'In Compare' : 'Compare'}
            </Button>
          </div>
        )}

        <div className="dk-pros-cons" style={format === 'list' ? { marginTop: 'auto' } : undefined}>
          <div className="dk-pro-line" title={product.topPro}>{product.topPro}</div>
          <div className="dk-con-line" title={product.topCon}>{product.topCon}</div>
        </div>

        {format === 'grid' && (
          <div className="dk-pcard__footer">
            <Button variant={isCompared ? 'fill' : 'outline'} size="sm" onClick={onToggleCompare}>
              {isCompared ? 'In Compare' : 'Compare'}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};
