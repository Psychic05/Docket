import React, { useState } from 'react';
import { DOCKET_CATEGORIES, DocketCategory, Product } from '../../types/docket';
import { Badge, Button, CheckboxLabel, DialogShell, Dropdown, InfoCard, Input, ProgressBar } from '../ui';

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
  const [category, setCategory] = useState<DocketCategory>('Laptops');
  const [releaseYear, setReleaseYear] = useState('2024');
  const [variantName, setVariantName] = useState('14"');
  const [price, setPrice] = useState('1199');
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
      releaseYear: parseInt(releaseYear, 10) || 2026,
      price: numPrice,
      verifiedOwners: 1,
      topPro: 'Newly listed — awaiting firsthand owner pros',
      topCon: 'No recurring failure patterns reported yet',
      trueCostPerYear: `$${Math.round(numPrice / 5)} / yr (est.)`,
      warrantyNote: '1-yr manufacturer standard',
      imageTint: '#F4F4F5',
      imageGlyph: (brand || name).slice(0, 4).toUpperCase(),
      variants: [
        { id: `${id}-base`, name: variantName.trim() || 'Base Configuration', sku: 'STD-2026', price: numPrice },
      ],
      metrics: [
        { label: 'Monetary Repair Value', score: 8.0, summary: 'Awaiting 6+ month ownership logs' },
        { label: 'Fix Speed', score: 8.0, summary: 'No repairs logged yet' },
        { label: 'Repair Safety', score: 8.0, summary: 'Baseline listing — awaiting owner ratings' },
        { label: 'Repair Simplicity', score: 8.0, summary: 'Awaiting teardown & repair logs' },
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

  const progressLabel =
    step === 'name'
      ? 'Step 1 of 3 · 33%'
      : step === 'specs'
      ? 'Step 2 of 3 · 66%'
      : step === 'preview'
      ? 'Step 3 of 3 · 100%'
      : 'Complete · 100%';
  const progressPct = step === 'name' ? 33 : step === 'specs' ? 66 : 100;

  return (
    <DialogShell flow="add-product" onClose={onClose}>
      {step === 'name' && (
        <>
          <div className="dk-flow-content dk-flow-content--lg">
            <ProgressBar label={progressLabel} percent={progressPct} />
            <div className="dk-flow-header dk-flow-header--sm">
              <h2 className="t-h5">Add a product</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Enter the full model name so we can check if it is already listed on Docket.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <Input
                label="Product name"
                value={name}
                onChange={setName}
                placeholder="e.g. Bose QuietComfort Ultra or Dell XPS 14"
                hint="Include brand and exact model number."
                error={error}
              />

              {duplicate && (
                <InfoCard inline type="info" tone="info">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontWeight: 500, color: 'var(--text-heading)' }}>Already on Docket: {duplicate.name}</span>
                    <Badge>{duplicate.category}</Badge>
                  </div>
                  <span className="t-body-sm">Open the existing listing instead of creating a duplicate.</span>
                  <div style={{ marginTop: 4 }}>
                    <Button variant="fill" onClick={() => onOpenProduct(duplicate.id)}>
                      Open Product Page
                    </Button>
                  </div>
                </InfoCard>
              )}

              <Dropdown
                label="Category"
                value={category}
                onChange={v => setCategory(v as DocketCategory)}
                options={DOCKET_CATEGORIES.map(c => ({ value: c, label: c }))}
              />
            </div>
          </div>

          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={handleContinueFromName}>Continue</Button>
          </div>
        </>
      )}

      {step === 'specs' && (
        <>
          <div className="dk-flow-content dk-flow-content--lg">
            <ProgressBar label={progressLabel} percent={progressPct} />
            <div className="dk-flow-header dk-flow-header--sm">
              <h2 className="t-h5">Confirm product specs</h2>
              <p className="t-body-sm dk-flow-subtitle">
                We pre-filled known specs for this model. Edit anything that looks off.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--24">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Input label="Brand" value={brand} onChange={setBrand} placeholder="ProBook" />
                <Input label="Release year" value={releaseYear} onChange={setReleaseYear} placeholder="2024" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <Input label="Variant" value={variantName} onChange={setVariantName} placeholder='14"' />
                <Input label="Launch price (MSRP)" value={price} onChange={setPrice} placeholder="$1,199" />
              </div>

              <Input
                label="Key claimed specs"
                value={claimedSpecs}
                onChange={setClaimedSpecs}
                placeholder='14" OLED · 16GB RAM · 512GB SSD · 1.2kg'
              />
            </div>
          </div>

          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('name')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('preview')}>Preview Listing</Button>
          </div>
        </>
      )}

      {step === 'preview' && (
        <>
          <div className="dk-flow-content dk-flow-content--lg">
            <ProgressBar label={progressLabel} percent={progressPct} />
            <div className="dk-flow-header dk-flow-header--sm">
              <h2 className="t-h5">Preview & publish</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Confirm the listing details before publishing to Docket.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--14">
              <InfoCard inline type="info" tone="default">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="t-body-lg" style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{name}</span>
                  <Badge>{category}</Badge>
                </div>
                <span className="t-body-sm">Brand: {brand} · {releaseYear} · Variant: {variantName || 'Base'} · Launch MSRP: ${price}</span>
                <span className="t-body-sm">Specs: {claimedSpecs || 'Standard factory specification'}</span>
              </InfoCard>

              <CheckboxLabel
                checked={confirmed}
                onChange={setConfirmed}
                label="I confirm these specs match the manufacturer's listing."
              />
            </div>
          </div>

          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('specs')}>Back</Button>
            <Button variant="fill" disabled={!confirmed} onClick={handlePublish}>Publish Product</Button>
          </div>
        </>
      )}

      {step === 'success' && (
        <>
          <div className="dk-flow-content dk-flow-content--lg">
            <ProgressBar label={progressLabel} percent={progressPct} />
            <div className="dk-flow-header dk-flow-header--sm">
              <h2 className="t-h5">Product added to Docket</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Your listing is live. Open the product page or post the first firsthand review.
              </p>
            </div>
            <div className="dk-flow-body dk-flow-body--14">
              <InfoCard inline type="info" tone="success">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--text-heading)' }}>{name}</div>
                    <div className="t-body-sm">{category} · Ready for owner reviews</div>
                  </div>
                  <Badge tone="success">Published</Badge>
                </div>
              </InfoCard>
            </div>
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
