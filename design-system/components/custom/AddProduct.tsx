import React, { useState } from 'react';
import { Product } from '../../types/docket';
import { Badge, Button, DialogShell, Dropdown, Input, ProgressBar, TextArea } from '../ui';

type AddStep = 'name' | 'specs' | 'preview' | 'success';

export interface AddProductProps {
  initialName?: string;
  existingProducts: Product[];
  onClose: () => void;
  onOpenProduct: (productId: string) => void;
  onCreateProduct: (product: Product) => void;
  onStartReview: (productId: string) => void;
}

export const AddProduct: React.FC<AddProductProps> = ({
  initialName = '',
  existingProducts,
  onClose,
  onOpenProduct,
  onCreateProduct,
  onStartReview,
}) => {
  const [step, setStep] = useState<AddStep>('name');
  const [name, setName] = useState(initialName);
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<'Laptops' | 'Audio' | 'Kitchen' | 'Home'>('Laptops');
  const [price, setPrice] = useState('999');
  const [sku, setSku] = useState('');
  const [claimedSpecs, setClaimedSpecs] = useState('');
  const [confirmed, setConfirmed] = useState(true);
  const [createdId, setCreatedId] = useState('');
  const [error, setError] = useState('');

  const duplicate = name.trim().length >= 3
    ? existingProducts.find(p => p.name.toLowerCase().includes(name.trim().toLowerCase()))
    : undefined;

  const handleContinueFromName = () => {
    if (!name.trim()) {
      setError('Enter a product name to continue.');
      return;
    }
    setError('');
    if (!brand.trim()) setBrand(name.trim().split(' ')[0]);
    setStep('specs');
  };

  const handlePublish = () => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-3);
    const numPrice = Math.max(1, parseInt(price.replace(/[^0-9]/g, ''), 10) || 499);
    const newProd: Product = {
      id,
      name: name.trim(),
      brand: brand.trim() || name.trim().split(' ')[0],
      category,
      releaseYear: 2026,
      price: numPrice,
      docketScore: 80,
      topPro: 'Newly listed — awaiting firsthand owner pros',
      topCon: 'No recurring failure patterns reported yet',
      trueCostPerYear: `$${Math.round(numPrice / 5)} / yr (est.)`,
      warrantyNote: '1-yr manufacturer standard',
      imageTint: '#E8EDFB',
      imageGlyph: (brand || name).slice(0, 4).toUpperCase(),
      variants: [
        { id: `${id}-base`, name: 'Base Configuration', sku: sku.trim() || 'STD-2026', price: numPrice },
      ],
      metrics: [
        { label: 'Build Quality', score: 8.0, summary: 'Baseline listing — awaiting owner ratings' },
        { label: 'Failure Rate', score: 8.0, summary: 'No failures logged yet' },
        { label: 'Repairability', score: 8.0, summary: 'Awaiting teardown & repair logs' },
        { label: 'Value Over Time', score: 8.0, summary: 'Awaiting 6+ month ownership logs' },
      ],
      specs: [
        {
          id: `${id}-s1`,
          label: 'Manufacturer claimed specs',
          claimed: claimedSpecs.trim() || 'Standard factory specification',
          reality: 'Awaiting first owner verification',
          verdict: 'Matches',
          ownerReports: 1,
        },
      ],
    };
    onCreateProduct(newProd);
    setCreatedId(id);
    setStep('success');
  };

  return (
    <DialogShell flow="add-product" onClose={onClose}>
      <ProgressBar
        label={
          step === 'name'
            ? 'Step 1 of 3 · 33%'
            : step === 'specs'
            ? 'Step 2 of 3 · 66%'
            : step === 'preview'
            ? 'Step 3 of 3 · 100%'
            : 'Complete · 100%'
        }
        percent={step === 'name' ? 33 : step === 'specs' ? 66 : 100}
      />

      {step === 'name' && (
        <>
          <div>
            <h2 className="t-h6">Add a product</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Enter the full model name so we can check if it is already listed on Docket.
            </p>
          </div>

          <Input
            label="Product name"
            value={name}
            onChange={setName}
            placeholder="e.g. Bose QuietComfort Ultra or Dell XPS 14"
            hint="Include brand and exact model number."
            error={error}
          />

          {duplicate && (
            <div
              style={{
                background: 'var(--surface-active)',
                border: '2px solid var(--border-active)',
                borderRadius: 'var(--radius-lg)',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>Already on Docket: {duplicate.name}</span>
                <Badge>{duplicate.category}</Badge>
              </div>
              <span className="t-body-sm">Open the existing listing instead of creating a duplicate.</span>
              <div>
                <Button variant="fill" size="sm" onClick={() => onOpenProduct(duplicate.id)}>
                  Open Product Page
                </Button>
              </div>
            </div>
          )}

          <Dropdown
            label="Category"
            value={category}
            onChange={v => setCategory(v as 'Laptops' | 'Audio' | 'Kitchen' | 'Home')}
            options={[
              { value: 'Laptops', label: 'Laptops' },
              { value: 'Audio', label: 'Audio' },
              { value: 'Kitchen', label: 'Kitchen' },
              { value: 'Home', label: 'Home' },
            ]}
          />

          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={handleContinueFromName}>Continue</Button>
          </div>
        </>
      )}

      {step === 'specs' && (
        <>
          <div>
            <h2 className="t-h6">Enter product details</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Add the baseline manufacturer specs so owners can verify them.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Input label="Brand" value={brand} onChange={setBrand} placeholder="e.g. Dell" />
            <Input label="Launch price (USD)" value={price} onChange={setPrice} placeholder="e.g. 1299" />
          </div>

          <Input label="Base Model / SKU (optional)" value={sku} onChange={setSku} placeholder="e.g. XPS14-9440" />

          <TextArea
            label="Claimed specs"
            value={claimedSpecs}
            onChange={setClaimedSpecs}
            placeholder="Battery life, weight, display, replaceable parts, warranty..."
            hint="Manufacturer-claimed specs so owners can rate Claimed vs. Reality."
          />

          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('name')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('preview')}>Preview Listing</Button>
          </div>
        </>
      )}

      {step === 'preview' && (
        <>
          <div>
            <h2 className="t-h6">Preview & publish</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Confirm the listing details before publishing to Docket.
            </p>
          </div>

          <div
            style={{
              background: 'var(--surface-default)',
              border: '2px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="t-body-lg" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{name}</span>
              <Badge>{category}</Badge>
            </div>
            <span className="t-body-sm">Brand: {brand} · Launch MSRP: ${price} · SKU: {sku || 'STD-2026'}</span>
            <span className="t-body-sm">Specs: {claimedSpecs || 'Standard factory specification'}</span>
          </div>

          <label className="dk-choice">
            <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />
            <span>I confirm these specs match the manufacturer's listing.</span>
          </label>

          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('specs')}>Back</Button>
            <Button variant="fill" disabled={!confirmed} onClick={handlePublish}>Publish Product</Button>
          </div>
        </>
      )}

      {step === 'success' && (
        <>
          <div>
            <h2 className="t-h5">Product added to Docket</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              Your listing is live. Open the product page or post the first firsthand review.
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-success)',
              border: '2px solid var(--border-success)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{name}</div>
              <div className="t-body-sm">{category} · Ready for owner reviews</div>
            </div>
            <Badge tone="success">Published</Badge>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => onOpenProduct(createdId)}>Open Product Page</Button>
            <Button variant="fill" onClick={() => onStartReview(createdId)}>Write First Review</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const AddProductDialog = AddProduct;
