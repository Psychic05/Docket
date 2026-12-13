import React from 'react';
import { Bookmark, X } from 'lucide-react';
import { Product } from '../../types/docket';
import { Button, IconButton, Tag } from '../ui/DocketPrimitives';
import './CustomComponents.css';

interface CompareFloatProps {
  visible: boolean;
  products: Product[];
  onRemove: (id: string) => void;
  onAddMore: () => void;
  onOpenCompare: () => void;
  onSaveComparison: () => void;
  onDismiss: () => void;
}

export const CompareFloat: React.FC<CompareFloatProps> = ({
  visible,
  products,
  onRemove,
  onAddMore,
  onOpenCompare,
  onSaveComparison,
  onDismiss,
}) => {
  if (!visible) return null;

  return (
    <aside className="dk-compare-float" aria-label="Comparison session tracker">
      <div className="dk-compare-float__tags">
        {products.map(p => (
          <Tag key={p.id} label={p.name.split(' (')[0]} selected onClick={() => onRemove(p.id)} />
        ))}
        {/* Always keep default Tag when 0 selected, or to add more products via search */}
        <Tag label="Add product" selected={false} onClick={onAddMore} />
      </div>

      <div className="dk-compare-float__actions">
        {products.length > 0 && (
          <Button variant="outline" size="sm" onClick={onSaveComparison}>
            <Bookmark size={13} />
            Save
          </Button>
        )}
        <Button variant="fill" size="sm" disabled={products.length < 2} onClick={onOpenCompare}>
          Compare ({products.length})
        </Button>
        <IconButton variant="transparent" aria-label="Close compare float" onClick={onDismiss} style={{ width: 30, height: 30 }}>
          <X size={16} />
        </IconButton>
      </div>
    </aside>
  );
};
