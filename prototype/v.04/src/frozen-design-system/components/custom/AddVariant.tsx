import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types/docket';
import { Button, DialogShell, Input, ProgressBar, TextArea } from '../ui';

export interface AddVariantProps {
  product: Product;
  onClose: () => void;
  onAddVariant: (variant: ProductVariant) => void;
}

export const AddVariant: React.FC<AddVariantProps> = ({ product, onClose, onAddVariant }) => {
  const [step, setStep] = useState<'sku' | 'specs' | 'done'>('sku');
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState(String(product.price));
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    onAddVariant({
      id: 'var-' + Date.now(),
      name: name.trim() || '32GB / 1TB Edition',
      sku: sku.trim() || 'SKU-2026',
      price: parseInt(price.replace(/[^0-9]/g, ''), 10) || product.price,
      notes: notes.trim() || undefined,
    });
    setStep('done');
  };

  return (
    <DialogShell flow="add-variant" onClose={onClose}>
      <ProgressBar
        label={step === 'sku' ? 'Step 1 of 2 · 50%' : step === 'specs' ? 'Step 2 of 2 · 90%' : 'Complete · 100%'}
        percent={step === 'sku' ? 50 : 100}
      />
      {step === 'sku' && (
        <>
          <div>
            <h2 className="t-h6">Add a product variant</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Parent details for {product.name} are inherited automatically.
            </p>
          </div>
          <Input label="Variant name" value={name} onChange={setName} placeholder="e.g. 32GB RAM · 1TB SSD (Matte)" />
          <Input label="Model / SKU code" value={sku} onChange={setSku} placeholder="e.g. 21KC0099US" />
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('specs')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'specs' && (
        <>
          <div>
            <h2 className="t-h6">Variant-specific differences</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Only list what differs from the base model.
            </p>
          </div>
          <Input label="Launch price (USD)" value={price} onChange={setPrice} placeholder="1499" />
          <TextArea label="Key differences" value={notes} onChange={setNotes} placeholder="Higher RAM, regional keyboard, matte display..." />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('sku')}>Back</Button>
            <Button variant="fill" onClick={handleSave}>Publish Variant</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <h2 className="t-h5">Variant added</h2>
          <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>
            The new SKU is now selectable on {product.name}.
          </p>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const AddVariantDialog = AddVariant;
