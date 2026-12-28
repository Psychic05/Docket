import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types/docket';
import { Button, CheckboxLabel, DialogShell, InfoCard, Input, ProgressBar, TextArea } from '../ui';

export interface AddVariantProps {
  product: Product;
  onClose: () => void;
  onAddVariant: (variant: ProductVariant) => void;
}

export const AddVariant: React.FC<AddVariantProps> = ({ product, onClose, onAddVariant }) => {
  const [step, setStep] = useState<'sku' | 'specs' | 'preview' | 'done'>('sku');
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState(String(product.price));
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(true);

  const resolvedName = name.trim() || '32GB RAM · 1TB SSD (Space Black)';
  const resolvedSku = sku.trim() || 'SKU-2026';
  const resolvedPrice = parseInt(price.replace(/[^0-9]/g, ''), 10) || product.price;

  const handleSave = () => {
    onAddVariant({
      id: 'var-' + Date.now(),
      name: resolvedName,
      sku: resolvedSku,
      price: resolvedPrice,
      notes: notes.trim() || undefined,
    });
    setStep('done');
  };

  const progressMap = {
    sku: { label: 'Step 1 of 3 · 33%', pct: 33 },
    specs: { label: 'Step 2 of 3 · 66%', pct: 66 },
    preview: { label: 'Step 3 of 3 · 100%', pct: 100 },
    done: { label: 'Complete · 100%', pct: 100 },
  };

  return (
    <DialogShell flow="add-variant" onClose={onClose}>
      {step === 'sku' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Add a product variant</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Parent details are inherited automatically — only define the missing SKU.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <InfoCard
                inline
                type="info"
                tone="default"
                title={product.name}
                message="Brand, category & baseline specs inherited"
              />
              <Input label="Variant name" value={name} onChange={setName} placeholder="e.g. 32GB RAM · 1TB SSD (Matte)" />
              <Input label="Model / SKU code" value={sku} onChange={setSku} placeholder="e.g. 21KC0099US" />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep('specs')}>Continue</Button>
          </div>
        </>
      )}
      {step === 'specs' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Variant-specific specs</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Only list specs that differ from the base model.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <Input label="Launch price (MSRP)" value={price} onChange={setPrice} placeholder="1499" />
              <TextArea label="Differences from base model" value={notes} onChange={setNotes} placeholder="Higher RAM/SSD, regional keyboard, matte display..." />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('sku')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('preview')}>Preview Variant</Button>
          </div>
        </>
      )}
      {step === 'preview' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Preview & publish variant</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Confirm the new SKU before adding it to the product page.
              </p>
            </div>
            <div className="dk-flow-body">
              <InfoCard
                inline
                type="info"
                tone="default"
                title={resolvedName}
                pillLabel={`$${resolvedPrice.toLocaleString()}`}
                message={`Parent: ${product.name} · SKU: ${resolvedSku}${notes.trim() ? ` · ${notes.trim()}` : ''}`}
              />
              <CheckboxLabel
                checked={confirmed}
                onChange={setConfirmed}
                label="I confirm this variant is an official manufacturer SKU"
              />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('specs')}>Back</Button>
            <Button variant="fill" disabled={!confirmed} onClick={handleSave}>Publish Variant</Button>
          </div>
        </>
      )}
      {step === 'done' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h5">Variant added</h2>
              <p className="t-body-sm dk-flow-subtitle">
                The new SKU is now selectable on the product page.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--12">
              <InfoCard
                inline
                type="info"
                tone="success"
                title={resolvedName}
                pillLabel="Published"
                pillTone="success"
                message={`Added under ${product.name} (${resolvedSku}).`}
              />
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={onClose}>Done</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const AddVariantDialog = AddVariant;
