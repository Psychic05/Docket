import React from 'react';
import { Bookmark, X } from 'lucide-react';
import { Product } from '../../types/docket';
import { Button, IconButton, Tag } from '../ui';
import './CustomComponents.css';

export interface CompareFloatProps {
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
    <div className="dk-compare-float" role="region" aria-label="Comparison tray">
      <div className="dk-compare-float__tags">
        {products.map(p => (
          <Tag key={p.id} label={p.name} selected onClick={() => onRemove(p.id)} />
        ))}
        <Tag
          label={products.length === 0 ? 'Add product' : 'Add'}
          selected={false}
          onClick={onAddMore}
        />
      </div>

      <div className="dk-compare-float__actions">
        <Button variant="fill" disabled={products.length === 0} onClick={onOpenCompare}>
          Compare{products.length > 0 ? ` (${products.length})` : ''}
        </Button>
        <IconButton
          variant="outline"
          aria-label="Save comparison to profile"
          title="Save comparison"
          onClick={onSaveComparison}
        >
          <Bookmark size={20} />
        </IconButton>
        <IconButton
          variant="transparent"
          aria-label="Close comparison tray"
          title="Close"
          onClick={onDismiss}
        >
          <X size={20} />
        </IconButton>
      </div>
    </div>
  );
};
