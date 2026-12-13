import React from 'react';
import { Bookmark, Check, Scale } from 'lucide-react';
import { Product } from '../../types/docket';
import { Badge, Button, IconButton } from '../ui/DocketPrimitives';
import './CustomComponents.css';

interface ProductCardProps {
  product: Product; format?: 'grid' | 'list'; isCompared: boolean; isBookmarked: boolean;
  reviewCount: number; onOpen: () => void; onToggleCompare: () => void; onToggleBookmark: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, format = 'grid', isCompared, isBookmarked, reviewCount, onOpen, onToggleCompare, onToggleBookmark }) => {
  const scoreTone = product.docketScore >= 85 ? 'success' : product.docketScore >= 75 ? 'default' : 'warning';
  return (
    <article className={`dk-pcard ${format === 'list' ? 'dk-pcard--list' : ''}`}>
      <div className="dk-pcard__thumb" style={{ background: product.imageTint }} onClick={onOpen} role="button" tabIndex={0}>
        <span className="dk-pcard__glyph">{product.imageGlyph}</span>
        <span className="t-caption">{product.brand} · {product.releaseYear}</span>
      </div>
      <div className="dk-pcard__body">
        <div className="dk-pcard__top">
          <div style={{ minWidth: 0 }}>
            <button type="button" className="dk-pcard__title" onClick={onOpen}>{product.name}</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <span className="dk-pcard__price">${product.price.toLocaleString()}</span>
              <span className="t-caption">{reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</span>
            </div>
          </div>
          <Badge tone={scoreTone}>{product.docketScore}</Badge>
        </div>
        <div className="dk-pros-cons">
          <div className="dk-pro-line">+ {product.topPro}</div>
          <div className="dk-con-line">− {product.topCon}</div>
        </div>
        <div className="dk-pcard__footer">
          <Button variant={isCompared ? 'fill' : 'outline'} size="sm" onClick={onToggleCompare}>
            {isCompared ? <Check size={13} /> : <Scale size={13} />}{isCompared ? 'In Compare' : 'Compare'}
          </Button>
          <IconButton variant="outline" active={isBookmarked} onClick={onToggleBookmark} style={{ width: 32, height: 32 }}>
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
          </IconButton>
        </div>
      </div>
    </article>
  );
};
