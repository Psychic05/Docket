import React, { useRef, useState } from 'react';
import { Folder, HelpCircle, Home, Search, Smile } from 'lucide-react';
import {
  AvatarGroup,
  AvatarLabel,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Carousel,
  CheckboxLabel,
  Dropdown,
  EmptyState,
  Field,
  IconButton,
  InfoCard,
  Input,
  Label,
  Link,
  Menu,
  PaginationBar,
  Popup,
  ProgressBar,
  ProsCons,
  RadioButtonLabel,
  SwitchLabel,
  TabBar,
  Table,
  Tag,
  TextArea,
  Thumbnail,
} from '../components/ui';
import {
  AddProduct,
  AddVariant,
  FilterMetricValues,
  Filters,
  Footer,
  Metrics,
  Navbar,
  Onboarding,
  ProductCard,
  ProfileBar,
  ProfileInfo,
  ReportProduct,
  ReportReview,
  ReviewCard,
  ReviewFlow,
  SignupLogin,
} from '../components/custom';
import { Product, ProductReview, UserProfile } from '../types/docket';
import { TokensPage } from './TokensPage';
import './Specimen.css';

type ActivePage = 'primitives' | 'tokens' | 'form' | 'navigation' | 'data-display' | 'custom';

const PAGE_META: Record<ActivePage, { eyebrow: string; title: string; subtitle: string }> = {
  primitives: {
    eyebrow: 'Foundations · 01',
    title: 'Primitives',
    subtitle: 'Raw color ramps and the base 0–32px numeric scale. Consumed by Alias tokens — never bound directly to UI.',
  },
  tokens: {
    eyebrow: 'Foundations · 02',
    title: 'Tokens & Variables',
    subtitle: 'All 56 Semantic color tokens (Light & Dark), Alias spacing/geometry variables, and the responsive Saira + Inter type scale.',
  },
  form: {
    eyebrow: 'Components · 01',
    title: 'Form Components',
    subtitle: 'All 9 form components in exact Figma order — built with custom Docket controls and variable-bound padding.',
  },
  navigation: {
    eyebrow: 'Components · 02',
    title: 'Navigation Components',
    subtitle: 'All 9 navigation primitives and chrome components — Buttons, Links, Breadcrumbs, Tabs, Navbar, Pagination, and Footer.',
  },
  'data-display': {
    eyebrow: 'Components · 03',
    title: 'Data Display Components',
    subtitle: 'All 10 data display primitives — Badges, Tags, Carousel, Progress Bar, Info Card, Table, Avatars, Thumbnails, Pros/Cons, and Empty State.',
  },
  custom: {
    eyebrow: 'Components · 04',
    title: 'Custom Components',
    subtitle: 'All 12 Docket domain components and interactive flow dialogs composed directly from the atomic library.',
  },
};

const SAMPLE_PRODUCT: Product = {
  id: 'fw13',
  name: 'Framework Laptop 13 (Core Ultra 1)',
  brand: 'Framework',
  category: 'Laptops',
  releaseYear: 2024,
  price: 1099,
  verifiedOwners: 148,
  topPro: 'Modular ports & 5-minute SSD/battery swap',
  topCon: 'Battery averages 7.5 hrs vs 12 hrs claimed',
  trueCostPerYear: '$220 / yr',
  warrantyNote: '2-yr parts availability',
  imageTint: '#F4F4F5',
  imageGlyph: 'FW13',
  variants: [{ id: 'v1', name: '16GB / 512GB Matte', sku: 'FW13-CU5', price: 1099 }],
  metrics: [
    { label: 'Monetary Repair Value', score: 9.2, summary: 'Upgradeable mainboard extends chassis life 5+ yrs' },
    { label: 'Fix Speed', score: 8.9, summary: 'Low 2-yr hardware failure; quick part swaps' },
    { label: 'Repair Safety', score: 8.6, summary: 'Rigid CNC aluminum chassis; low bricking risk' },
    { label: 'Repair Simplicity', score: 9.8, summary: 'Single T5 screwdriver access' },
  ],
  specs: [
    { id: 's1', label: 'Battery life', claimed: '12 hrs', reality: '7.5–8.5 hrs', verdict: 'Overstated', ownerReports: 84 },
    { id: 's2', label: 'RAM & SSD', claimed: 'User upgradeable', reality: '5-minute swap', verdict: 'Matches', ownerReports: 112 },
  ],
};

const SAMPLE_REVIEW: ProductReview = {
  id: 'rev-1',
  productId: 'fw13',
  variantName: '16GB / 512GB Matte',
  author: 'Maya Kulkarni',
  handle: '@maya_k',
  tier: 2,
  ownershipDuration: '14 months',
  date: 'Nov 2026',
  scores: { monetaryRepairValue: 9, fixSpeed: 9, repairSafety: 9, repairSimplicity: 10 },
  pro: 'Replaced a worn USB-C module in 30 seconds without opening the lid.',
  con: 'Speakers are thin and real-world battery sits around 8 hours.',
  body: 'After 14 months of daily commuting, the hinge feels identical to day one. Swapping the expansion cards when switching desks is genuinely useful, and every internal part has a QR code linking straight to a repair guide.',
  photosCount: 2,
  replies: [
    { id: 'rep-1', author: 'Daniel Cho', handle: '@dcho_hw', tier: 3, date: 'Dec 2026', body: 'Same here — upgrading to the 61Wh battery added ~1.5 hrs.' },
  ],
};

const GUEST_USER: UserProfile = {
  loggedIn: false,
  name: 'Guest',
  handle: '@guest',
  email: '',
  tier: null,
  bookmarkedIds: [],
  savedComparisons: [],
};

const SIGNED_IN_USER: UserProfile = {
  loggedIn: true,
  name: 'Alex Chen',
  handle: '@alex_chen',
  email: 'alex@docket.app',
  tier: 2,
  bookmarkedIds: ['fw13'],
  savedComparisons: [],
};

const SIDEBAR_GROUPS: Array<{
  title?: string;
  page: ActivePage;
  items: Array<{ id: string; label: string }>;
}> = [
  {
    title: 'Foundations',
    page: 'primitives',
    items: [{ id: 'primitives', label: 'Primitives' }],
  },
  {
    page: 'tokens',
    items: [{ id: 'tokens', label: 'Tokens and Variables' }],
  },
  {
    title: 'Form Components',
    page: 'form',
    items: [
      { id: 'form-label', label: 'Label' },
      { id: 'form-field', label: 'Field' },
      { id: 'form-input', label: 'Input' },
      { id: 'form-menu', label: 'Menu' },
      { id: 'form-dropdown', label: 'Dropdown' },
      { id: 'form-checkbox', label: 'Checkbox' },
      { id: 'form-radio', label: 'Radio Button' },
      { id: 'form-switch', label: 'Switch' },
      { id: 'form-textarea', label: 'Text Area' },
    ],
  },
  {
    title: 'Navigation Components',
    page: 'navigation',
    items: [
      { id: 'nav-button', label: 'Button' },
      { id: 'nav-icon-button', label: 'Icon Button' },
      { id: 'nav-button-group', label: 'Button Group' },
      { id: 'nav-link', label: 'Link' },
      { id: 'nav-breadcrumb', label: 'Breadcrumb' },
      { id: 'nav-tab-bar', label: 'Tab Bar' },
      { id: 'nav-navbar', label: 'Navbar' },
      { id: 'nav-pagination', label: 'Pagination' },
      { id: 'nav-footer', label: 'Footer' },
    ],
  },
  {
    title: 'Data Display Components',
    page: 'data-display',
    items: [
      { id: 'dd-badge', label: 'Badge' },
      { id: 'dd-tag', label: 'Tag' },
      { id: 'dd-carousel', label: 'Carousel' },
      { id: 'dd-progress', label: 'Progress Bar' },
      { id: 'dd-info-card', label: 'Info Card' },
      { id: 'dd-table', label: 'Table' },
      { id: 'dd-avatar', label: 'Avatar' },
      { id: 'dd-thumbnail', label: 'Thumbnail' },
      { id: 'dd-pros-cons', label: 'Pros&Cons' },
      { id: 'dd-empty', label: 'Empty State' },
    ],
  },
  {
    title: 'Custom Components',
    page: 'custom',
    items: [
      { id: 'custom-compare-float', label: 'Compare Float' },
      { id: 'custom-metrics', label: 'Metric Box' },
      { id: 'custom-product-card', label: 'Product Card' },
      { id: 'custom-review-card', label: 'Review Card' },
      { id: 'custom-profile-bar', label: 'Profile Bar' },
      { id: 'custom-filter', label: 'Filter' },
      { id: 'custom-flows', label: 'Flows (7)' },
    ],
  },
];

export const SpecimenApp: React.FC = () => {
  const [activePage, setActivePage] = useState<ActivePage>('form');
  const [activeAnchor, setActiveAnchor] = useState<string>('form-label');
  const [fieldVal, setFieldVal] = useState('');
  const [inputVal, setInputVal] = useState('');
  const [menuVal, setMenuVal] = useState('m2');
  const [dropVal, setDropVal] = useState('laptops');
  const [checked, setChecked] = useState(true);
  const [radioVal, setRadioVal] = useState('a');
  const [switched, setSwitched] = useState(true);
  const [taVal, setTaVal] = useState('');
  const [groupVal, setGroupVal] = useState('opt1');
  const [iconGroupVal, setIconGroupVal] = useState('i1');
  const [tabVal, setTabVal] = useState('t1');
  const [pageNum, setPageNum] = useState(1);
  const [popupMsg, setPopupMsg] = useState<string | null>(null);
  const [compared, setCompared] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [openFlow, setOpenFlow] = useState<string | null>(null);
  const [filterCat, setFilterCat] = useState('');
  const [filterPrice, setFilterPrice] = useState<[number, number]>([400, 1800]);
  const [filterMetrics, setFilterMetrics] = useState<FilterMetricValues>({
    monetaryRepairValue: 'any',
    fixSpeed: '6',
    repairSafety: '8',
    repairSimplicity: 'any',
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const jumpTo = (page: ActivePage, anchorId: string) => {
    setActivePage(page);
    setActiveAnchor(anchorId);
    setTimeout(() => {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const hero = PAGE_META[activePage];

  return (
    <div className="spec-shell">
      <aside className="spec-rail">
        <div className="spec-brand">
          <div className="spec-brand__name">Docket</div>
          <div className="spec-brand__meta">Design System · Live Sheet</div>
        </div>

        {SIDEBAR_GROUPS.map((grp, gIdx) => (
          <div key={gIdx} className="spec-nav-group">
            {grp.title && <div className="spec-nav-group__title">{grp.title}</div>}
            {grp.items.map(item => (
              <button
                key={item.id}
                type="button"
                className={`spec-nav-btn ${activeAnchor === item.id ? 'is-active' : ''}`}
                onClick={() => jumpTo(grp.page, item.id)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </aside>

      <main className="spec-main">
        <header className="spec-hero">
          <span className="spec-hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="spec-hero__title">{hero.title}</h1>
          <p className="spec-hero__sub">{hero.subtitle}</p>
        </header>

        {(activePage === 'primitives' || activePage === 'tokens') && <TokensPage section={activePage} />}

        {/* ==================== → FORM COMPONENTS ==================== */}
        {activePage === 'form' && (
          <>
            <section id="form-label" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Label</h2>
                <span className="spec-section__id">311:2160</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Label showInfo>Label</Label>
                  <Label required showInfo>Label</Label>
                  <Label showInfo skeleton>Label</Label>
                </div>
              </div>
            </section>

            <section id="form-field" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Field</h2>
                <span className="spec-section__id">312:2216 · 36px height</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span><span>Skeleton</span>
                </div>
                <div className="spec-matrix-row" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span className="spec-matrix-label">Default</span>
                  <Field value={fieldVal} onChange={setFieldVal} placeholder="Text" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" onChange={() => {}} placeholder="Text" status="hover" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" onChange={() => {}} placeholder="Text" status="focus" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" onChange={() => {}} placeholder="Text" status="disabled" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" onChange={() => {}} status="skeleton" />
                </div>
                <div className="spec-matrix-row" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span className="spec-matrix-label">Default-Active</span>
                  <Field value="" active onChange={() => {}} placeholder="Text" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" active onChange={() => {}} placeholder="Text" status="hover" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" active onChange={() => {}} placeholder="Text" status="focus" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="" active onChange={() => {}} placeholder="Text" status="disabled" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <span />
                </div>
                <div className="spec-matrix-row" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span className="spec-matrix-label">Filled</span>
                  <Field value="Text" onChange={() => {}} leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} status="hover" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} status="focus" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} status="disabled" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <span />
                </div>
                <div className="spec-matrix-row" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span className="spec-matrix-label">Filled-Active</span>
                  <Field value="Text" active onChange={() => {}} leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" active onChange={() => {}} status="hover" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" active onChange={() => {}} status="focus" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" active onChange={() => {}} status="disabled" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <span />
                </div>
                <div className="spec-matrix-row" style={{ gridTemplateColumns: '116px repeat(5, minmax(136px, 1fr))' }}>
                  <span className="spec-matrix-label">Error</span>
                  <Field value="Text" onChange={() => {}} error leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} error status="hover" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} error status="focus" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <Field value="Text" onChange={() => {}} error status="disabled" leadingIcon={<Folder size={20} />} trailingIcon={<HelpCircle size={20} />} />
                  <span />
                </div>
              </div>
            </section>

            <section id="form-input" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Input</h2>
                <span className="spec-section__id">312:2716 · Label + Field + Hint (12px gap)</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 502 }}>
                  <Input label="Label" showInfo value={inputVal} onChange={setInputVal} placeholder="Text" hint="Hint Copy" />
                  <Input label="Please enter your phone number" showInfo value="" onChange={() => {}} placeholder="432-432-4321" hint="Hint Copy" leadingIcon={<Search size={20} />} />
                  <Input label="Label" showInfo value="" onChange={() => {}} status="skeleton" />
                </div>
              </div>
            </section>

            <section id="form-menu" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Menu</h2>
                <span className="spec-section__id">432:2386 · Type=Open &amp; Type=Default (Hamburger Trigger)</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="spec-matrix-label">Type=Open (246px)</span>
                    <Menu
                      type="open"
                      selectedValue={menuVal}
                      onSelect={setMenuVal}
                      items={[
                        { value: 'm1', label: 'Menu' },
                        { value: 'm2', label: 'Menu' },
                        { value: 'm3', label: 'Menu', status: 'hover' },
                        { value: 'm4', label: 'Menu', disabled: true },
                        { value: 'm5', label: 'Skeleton', status: 'skeleton' },
                      ]}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="spec-matrix-label">Type=Default (Click trigger to toggle)</span>
                    <Menu
                      type="default"
                      selectedValue={menuVal}
                      onSelect={setMenuVal}
                      items={[
                        { value: 'm1', label: 'Browse Products' },
                        { value: 'm2', label: 'Compare Models' },
                        { value: 'm3', label: 'Add Product' },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section id="form-dropdown" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Dropdown</h2>
                <span className="spec-section__id">313:3487</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28, alignItems: 'start' }}>
                  <Dropdown
                    label="Label"
                    showInfo
                    hint="Hint Copy"
                    value={dropVal}
                    onChange={setDropVal}
                    options={[
                      { value: 'laptops', label: 'Laptops' },
                      { value: 'audio', label: 'ANC Headphones' },
                      { value: 'kitchen', label: 'Kitchen Appliances' },
                    ]}
                  />
                  <Dropdown
                    label="Label"
                    showInfo
                    hint="Hint Copy"
                    defaultOpen
                    value={dropVal}
                    onChange={setDropVal}
                    options={[
                      { value: 'm1', label: 'Menu' },
                      { value: 'laptops', label: 'Menu' },
                      { value: 'm3', label: 'Menu' },
                    ]}
                  />
                  <Dropdown label="Label" showInfo skeleton value="" onChange={() => {}} options={[]} />
                </div>
              </div>
            </section>

            <section id="form-checkbox" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Checkbox</h2>
                <span className="spec-section__id">315:4585</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span><span>Skeleton</span>
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Unselected</span>
                  <CheckboxLabel checked={false} onChange={() => {}} />
                  <CheckboxLabel checked={false} status="hover" onChange={() => {}} />
                  <CheckboxLabel checked={false} status="focus" onChange={() => {}} />
                  <CheckboxLabel checked={false} status="disabled" onChange={() => {}} />
                  <CheckboxLabel checked={false} status="skeleton" onChange={() => {}} />
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Selected</span>
                  <CheckboxLabel checked={true} onChange={() => {}} />
                  <CheckboxLabel checked={true} status="hover" onChange={() => {}} />
                  <CheckboxLabel checked={true} status="focus" onChange={() => {}} />
                  <CheckboxLabel checked={true} status="disabled" onChange={() => {}} />
                  <CheckboxLabel label="Interactive" checked={checked} onChange={setChecked} />
                </div>
              </div>
            </section>

            <section id="form-radio" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Radio Button</h2>
                <span className="spec-section__id">315:4676</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span><span>Skeleton</span>
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Unselected</span>
                  <RadioButtonLabel name="r-u" checked={false} onChange={() => {}} />
                  <RadioButtonLabel name="r-uh" checked={false} status="hover" onChange={() => {}} />
                  <RadioButtonLabel name="r-uf" checked={false} status="focus" onChange={() => {}} />
                  <RadioButtonLabel name="r-ud" checked={false} status="disabled" onChange={() => {}} />
                  <RadioButtonLabel name="r-us" checked={false} status="skeleton" onChange={() => {}} />
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Selected</span>
                  <RadioButtonLabel name="r-s" checked={true} onChange={() => {}} />
                  <RadioButtonLabel name="r-sh" checked={true} status="hover" onChange={() => {}} />
                  <RadioButtonLabel name="r-sf" checked={true} status="focus" onChange={() => {}} />
                  <RadioButtonLabel name="r-sd" checked={true} status="disabled" onChange={() => {}} />
                  <div style={{ display: 'flex', gap: 12 }}>
                    <RadioButtonLabel name="r-live" label="A" checked={radioVal === 'a'} onChange={() => setRadioVal('a')} />
                    <RadioButtonLabel name="r-live" label="B" checked={radioVal === 'b'} onChange={() => setRadioVal('b')} />
                  </div>
                </div>
              </div>
            </section>

            <section id="form-switch" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Switch</h2>
                <span className="spec-section__id">315:4736</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span><span>Skeleton</span>
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Off</span>
                  <SwitchLabel checked={false} onChange={() => {}} />
                  <SwitchLabel checked={false} status="hover" onChange={() => {}} />
                  <SwitchLabel checked={false} status="focus" onChange={() => {}} />
                  <SwitchLabel checked={false} status="disabled" onChange={() => {}} />
                  <SwitchLabel checked={false} status="skeleton" onChange={() => {}} />
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">On</span>
                  <SwitchLabel checked={true} onChange={() => {}} />
                  <SwitchLabel checked={true} status="hover" onChange={() => {}} />
                  <SwitchLabel checked={true} status="focus" onChange={() => {}} />
                  <SwitchLabel checked={true} status="disabled" onChange={() => {}} />
                  <SwitchLabel label="Interactive" checked={switched} onChange={setSwitched} />
                </div>
              </div>
            </section>

            <section id="form-textarea" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Text Area</h2>
                <span className="spec-section__id">315:4763</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
                  <TextArea label="Label" showInfo hint="Hint Copy" value={taVal} onChange={setTaVal} placeholder="Text Area" rows={3} />
                  <TextArea label="Hover" value="" onChange={() => {}} placeholder="Text Area" status="hover" rows={3} />
                  <TextArea label="Focus" value="" onChange={() => {}} placeholder="Text Area" status="focus" rows={3} />
                  <TextArea label="Disabled" value="" onChange={() => {}} placeholder="Text Area" status="disabled" rows={3} />
                  <TextArea label="Skeleton" showInfo value="" onChange={() => {}} status="skeleton" rows={3} />
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== → NAVIGATION COMPONENTS ==================== */}
        {activePage === 'navigation' && (
          <>
            <section id="nav-button" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Button</h2>
                <span className="spec-section__id">311:1845</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head spec-matrix-head--6">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Active</span><span>Disabled</span><span>Skeleton</span>
                </div>
                {(['fill', 'outline', 'outline-secondary', 'transparent', 'secondary'] as const).map((variant, idx) => (
                  <div key={variant} className="spec-matrix-row spec-matrix-row--6">
                    <span className="spec-matrix-label" style={{ textTransform: 'capitalize' }}>{variant}</span>
                    <Button variant={variant} iconLeft={<Smile size={18} />} iconRight={<Smile size={18} />}>Button</Button>
                    <Button variant={variant} status="hover" iconLeft={<Smile size={18} />} iconRight={<Smile size={18} />}>Button</Button>
                    <Button variant={variant} status="focus" iconLeft={<Smile size={18} />} iconRight={<Smile size={18} />}>Button</Button>
                    <Button variant={variant} status="active" iconLeft={<Smile size={18} />} iconRight={<Smile size={18} />}>Button</Button>
                    <Button variant={variant} status="disabled" iconLeft={<Smile size={18} />} iconRight={<Smile size={18} />}>Button</Button>
                    {idx === 0 ? <Button variant="skeleton" /> : <span />}
                  </div>
                ))}
              </div>
            </section>

            <section id="nav-icon-button" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Icon Button</h2>
                <span className="spec-section__id">311:2065</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head spec-matrix-head--6">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Active</span><span>Disabled</span><span>Skeleton</span>
                </div>
                {(['fill', 'outline', 'transparent', 'secondary', 'secondary-outline'] as const).map((variant, idx) => (
                  <div key={variant} className="spec-matrix-row spec-matrix-row--6">
                    <span className="spec-matrix-label">{variant}</span>
                    <IconButton variant={variant} aria-label="Sample"><Smile size={20} /></IconButton>
                    <IconButton variant={variant} status="hover" aria-label="Sample"><Smile size={20} /></IconButton>
                    <IconButton variant={variant} status="focus" aria-label="Sample"><Smile size={20} /></IconButton>
                    <IconButton variant={variant} status="active" aria-label="Sample"><Smile size={20} /></IconButton>
                    <IconButton variant={variant} status="disabled" aria-label="Sample"><Smile size={20} /></IconButton>
                    {idx === 0 ? <IconButton variant="skeleton" aria-label="Loading" /> : <span />}
                  </div>
                ))}
              </div>
            </section>

            <section id="nav-button-group" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Button Group</h2>
                <span className="spec-section__id">316:6105</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
                  <ButtonGroup
                    value={groupVal}
                    onChange={setGroupVal}
                    options={[
                      { value: 'opt1', label: 'Button', icon: <Smile size={16} /> },
                      { value: 'opt2', label: 'Button', icon: <Smile size={16} /> },
                      { value: 'opt3', label: 'Button', icon: <Smile size={16} /> },
                    ]}
                  />
                  <ButtonGroup
                    type="icon"
                    value={iconGroupVal}
                    onChange={setIconGroupVal}
                    options={[
                      { value: 'i1', label: 'Option 1', icon: <Smile size={18} /> },
                      { value: 'i2', label: 'Option 2', icon: <Smile size={18} /> },
                      { value: 'i3', label: 'Option 3', icon: <Smile size={18} /> },
                    ]}
                  />
                </div>
              </div>
            </section>

            <section id="nav-link" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Link</h2>
                <span className="spec-section__id">313:3875</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head spec-matrix-head--4">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span>
                </div>
                {(['default', 'action', 'underlined', 'act-underlined'] as const).map(variant => (
                  <div key={variant} className="spec-matrix-row spec-matrix-row--4">
                    <span className="spec-matrix-label">{variant}</span>
                    <Link variant={variant} iconLeft={<Home size={16} />} href="#l1">Link</Link>
                    <Link variant={variant} status="hover" iconLeft={<Home size={16} />} href="#l2">Link</Link>
                    <Link variant={variant} status="focus" iconLeft={<Home size={16} />} href="#l3">Link</Link>
                    <Link variant={variant} status="disabled" iconLeft={<Home size={16} />} href="#l4">Link</Link>
                  </div>
                ))}
              </div>
            </section>

            <section id="nav-breadcrumb" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Breadcrumb</h2>
                <span className="spec-section__id">314:4532</span>
              </div>
              <div className="spec-stage">
                <Breadcrumb items={[{ label: 'Home', onClick: () => {} }, { label: 'Laptops', onClick: () => {} }, { label: 'ProBook Aero 14', active: true }]} />
              </div>
            </section>

            <section id="nav-tab-bar" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Tab Bar</h2>
                <span className="spec-section__id">315:5637</span>
              </div>
              <div className="spec-stage">
                <TabBar
                  value={tabVal}
                  onChange={setTabVal}
                  tabs={[
                    { value: 't1', label: 'Overview', iconLeft: <Smile size={16} /> },
                    { value: 't2', label: 'Specs', iconLeft: <Smile size={16} /> },
                    { value: 't3', label: 'Reviews', iconLeft: <Smile size={16} /> },
                    { value: 't4', label: 'Compare', iconLeft: <Smile size={16} /> },
                  ]}
                />
              </div>
            </section>

            <section id="nav-navbar" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Navbar</h2>
                <span className="spec-section__id">430:2048</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 8 }}>Type=Default, Status=Guest</span>
                  <Navbar variant="default" route={{ name: 'search', query: '' }} user={GUEST_USER} compareCount={0} searchInputRef={searchRef} onNavigate={() => {}} onOpenAuth={() => {}} onAddProduct={() => {}} />
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 8 }}>Type=Default, Status=Logged In</span>
                  <Navbar variant="default" route={{ name: 'search', query: '' }} user={SIGNED_IN_USER} compareCount={0} searchInputRef={searchRef} onNavigate={() => {}} onOpenAuth={() => {}} onAddProduct={() => {}} />
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 8 }}>Type=Home, Status=Guest</span>
                  <Navbar variant="home" route={{ name: 'home' }} user={GUEST_USER} compareCount={0} onNavigate={() => {}} onOpenAuth={() => {}} onAddProduct={() => {}} />
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 8 }}>Type=Home, Status=Logged In</span>
                  <Navbar variant="home" route={{ name: 'home' }} user={SIGNED_IN_USER} compareCount={0} onNavigate={() => {}} onOpenAuth={() => {}} onAddProduct={() => {}} />
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 8 }}>Type=Default, Status=Onboarding</span>
                  <Navbar variant="onboarding" route={{ name: 'home' }} user={SIGNED_IN_USER} compareCount={0} onNavigate={() => {}} onOpenAuth={() => {}} onAddProduct={() => {}} />
                </div>
              </div>
            </section>

            <section id="nav-pagination" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Pagination Bar</h2>
                <span className="spec-section__id">575:5190</span>
              </div>
              <div className="spec-stage">
                <PaginationBar page={pageNum} totalPages={14} onChange={setPageNum} contextText="Showing 1–12 of 218 verified owner logs" />
              </div>
            </section>

            <section id="nav-footer" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Footer</h2>
                <span className="spec-section__id">581:5309</span>
              </div>
              <div className="spec-stage">
                <Footer onNavigate={() => {}} onAddProduct={() => {}} onResetDemo={() => {}} />
              </div>
            </section>
          </>
        )}

        {/* ==================== → DATA DISPLAY COMPONENTS ==================== */}
        {activePage === 'data-display' && (
          <>
            <section id="dd-badge" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Badge</h2>
                <span className="spec-section__id">315:4915</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head spec-matrix-head--4">
                  <span /><span>Number</span><span>Dot</span><span>Dot-small</span><span>Pill</span>
                </div>
                {(['default', 'error', 'success', 'warning', 'skeleton'] as const).map(tone => (
                  <div key={tone} className="spec-matrix-row spec-matrix-row--4">
                    <span className="spec-matrix-label" style={{ textTransform: 'capitalize' }}>{tone}</span>
                    <Badge type="number" tone={tone}>99</Badge>
                    <Badge type="dot" tone={tone} />
                    <Badge type="dot-small" tone={tone} />
                    <Badge type="pill" tone={tone}>99</Badge>
                  </div>
                ))}
              </div>
            </section>

            <section id="dd-tag" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Tag</h2>
                <span className="spec-section__id">315:5003</span>
              </div>
              <div className="spec-stage">
                <div className="spec-matrix-head">
                  <span /><span>Default</span><span>Hover</span><span>Focus</span><span>Disabled</span><span>Skeleton</span>
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Default (+)</span>
                  <Tag label="Tag" />
                  <Tag label="Tag" status="hover" />
                  <Tag label="Tag" status="focus" />
                  <Tag label="Tag" status="disabled" />
                  <Tag label="Tag" status="skeleton" />
                </div>
                <div className="spec-matrix-row">
                  <span className="spec-matrix-label">Selected (×)</span>
                  <Tag label="Tag" selected />
                  <Tag label="Tag" selected status="hover" />
                  <Tag label="Tag" selected status="focus" />
                  <Tag label="Tag" selected status="disabled" />
                  <span />
                </div>
              </div>
            </section>

            <section id="dd-carousel" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Carousel</h2>
                <span className="spec-section__id">315:5800</span>
              </div>
              <div className="spec-stage">
                <div style={{ maxWidth: 420 }}>
                  <Carousel
                    slides={[
                      <div key="1" style={{ padding: 32, textAlign: 'center', background: 'var(--surface-active)' }}>Slide 1 — Owner Chassis Photo</div>,
                      <div key="2" style={{ padding: 32, textAlign: 'center', background: 'var(--surface-default)' }}>Slide 2 — Internal SSD Bay</div>,
                      <div key="3" style={{ padding: 32, textAlign: 'center', background: 'var(--surface-success-subtle)' }}>Slide 3 — 18-Month Wear Check</div>,
                    ]}
                  />
                </div>
              </div>
            </section>

            <section id="dd-progress" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Progress Bar</h2>
                <span className="spec-section__id">316:5829</span>
              </div>
              <div className="spec-stage">
                <div style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <ProgressBar label="Step 1 of 3 · 33%" percent={33} />
                  <ProgressBar label="Calibration Complete · 100%" percent={100} />
                </div>
              </div>
            </section>

            <section id="dd-info-card" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Info Card</h2>
                <span className="spec-section__id">573:4795 · 10 variants (Snackbar &amp; Info × 5 tones)</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="spec-matrix-label">Type=Snackbar (Default · Info · Error · Success · Warning)</span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
                    {(['default', 'info', 'error', 'success', 'warning'] as const).map(tone => (
                      <InfoCard
                        key={`sb-${tone}`}
                        inline
                        type="snackbar"
                        tone={tone}
                        title={`Title (${tone})`}
                        message="Lorem Ipsum"
                        linkLabel="Link"
                        onLinkClick={() => {}}
                        secondaryActionLabel="Button"
                        onSecondaryAction={() => {}}
                        primaryActionLabel="Button"
                        onPrimaryAction={() => {}}
                        progressPercent={35}
                        onDismiss={() => {}}
                      />
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="spec-matrix-label">Type=Info (Default · Info · Error · Success · Warning)</span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                    {(['default', 'info', 'error', 'success', 'warning'] as const).map(tone => (
                      <InfoCard
                        key={`in-${tone}`}
                        inline
                        type="info"
                        tone={tone}
                        title={`Snackbar title (${tone})`}
                        message="Lorem Ipsum"
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <Button variant="outline" onClick={() => setPopupMsg('Saved comparison to your Profile.')}>
                    Preview Live Fixed Snackbar
                  </Button>
                </div>
                {popupMsg && (
                  <InfoCard
                    type="snackbar"
                    tone="info"
                    title="Saved to Profile"
                    message={popupMsg}
                    progressPercent={80}
                    onDismiss={() => setPopupMsg(null)}
                  />
                )}
              </div>
            </section>

            <section id="dd-table" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Table</h2>
                <span className="spec-section__id">434:7347</span>
              </div>
              <div className="spec-stage">
                <Table
                  rowKey={r => r.id}
                  rows={SAMPLE_PRODUCT.specs}
                  columns={[
                    { key: 'label', header: 'Category', render: r => <strong>{r.label}</strong> },
                    { key: 'claimed', header: 'Claimed', render: r => r.claimed },
                    { key: 'reality', header: 'Found', render: r => r.reality },
                    { key: 'verdict', header: 'Verdict', render: r => <Badge tone={r.verdict === 'Matches' ? 'success' : 'warning'}>{r.verdict}</Badge> },
                  ]}
                />
              </div>
            </section>

            <section id="dd-avatar" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Avatar</h2>
                <span className="spec-section__id">318:2163 · 318:2158</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 36, alignItems: 'center', flexWrap: 'wrap' }}>
                  <AvatarLabel name="@alex_builds" subtitle="Tier 2 · Everyday DIYer" initials="AB" />
                  <AvatarGroup
                    items={[
                      { name: 'Maya K', initials: 'MK' },
                      { name: 'Daniel C', initials: 'DC' },
                      { name: 'Hannah L', initials: 'HL' },
                      { name: 'Alex B', initials: 'AB' },
                      { name: 'Sam R', initials: 'SR' },
                      { name: 'Priya N', initials: 'PN' },
                    ]}
                    maxVisible={4}
                  />
                </div>
              </div>
            </section>

            <section id="dd-thumbnail" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Thumbnail</h2>
                <span className="spec-section__id">346:1379</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 10 }}>Status=Filled (16:9 · 4:3 · 1:1)</span>
                  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ width: 220 }}><Thumbnail aspectRatio="16:9" status="filled" alt="16:9 filled" glyph="16:9" tint="#E8EDFB" /></div>
                    <div style={{ width: 180 }}><Thumbnail aspectRatio="4:3" status="filled" alt="4:3 filled" glyph="4:3" tint="#E8EDFB" /></div>
                    <div style={{ width: 140 }}><Thumbnail aspectRatio="1:1" status="filled" alt="1:1 filled" glyph="1:1" tint="#E8EDFB" /></div>
                  </div>
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 10 }}>Status=Hover (16:9 · 4:3 · 1:1)</span>
                  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ width: 220 }}><Thumbnail aspectRatio="16:9" status="hover" alt="16:9 hover" glyph="16:9" tint="#E8EDFB" /></div>
                    <div style={{ width: 180 }}><Thumbnail aspectRatio="4:3" status="hover" alt="4:3 hover" glyph="4:3" tint="#E8EDFB" /></div>
                    <div style={{ width: 140 }}><Thumbnail aspectRatio="1:1" status="hover" alt="1:1 hover" glyph="1:1" tint="#E8EDFB" /></div>
                  </div>
                </div>
                <div>
                  <span className="spec-matrix-label" style={{ display: 'block', marginBottom: 10 }}>Status=Upload (16:9 · 4:3 · 1:1)</span>
                  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ width: 220 }}><Thumbnail aspectRatio="16:9" status="upload" alt="16:9 upload" onUpload={() => {}} /></div>
                    <div style={{ width: 180 }}><Thumbnail aspectRatio="4:3" status="upload" alt="4:3 upload" onUpload={() => {}} /></div>
                    <div style={{ width: 140 }}><Thumbnail aspectRatio="1:1" status="upload" alt="1:1 upload" onUpload={() => {}} /></div>
                  </div>
                </div>
              </div>
            </section>

            <section id="dd-pros-cons" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Pros&amp;Cons</h2>
                <span className="spec-section__id">561:3953</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">Lg Padding · Default</span>
                    <ProsCons pro="Rigid CNC hinge & swappable SSD" con="Battery falls short of 18-hr claim" padding="lg" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">Sm Padding · Default</span>
                    <ProsCons pro="Rigid CNC hinge & swappable SSD" con="Battery falls short of 18-hr claim" padding="sm" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">None · Default</span>
                    <ProsCons pro="Rigid CNC hinge & swappable SSD" con="Battery falls short of 18-hr claim" padding="none" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">Lg Padding · Skeleton</span>
                    <ProsCons padding="lg" status="skeleton" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">Sm Padding · Skeleton</span>
                    <ProsCons padding="sm" status="skeleton" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="spec-matrix-label">None · Skeleton</span>
                    <ProsCons padding="none" status="skeleton" />
                  </div>
                </div>
              </div>
            </section>

            <section id="dd-empty" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Empty State</h2>
                <span className="spec-section__id">591:1547</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="spec-matrix-label">Type=Page</span>
                  <EmptyState
                    type="page"
                    title="No matching products found"
                    description="Try adjusting your search or add this model with baseline manufacturer specs."
                    secondaryAction={<Button variant="outline">Clear Search</Button>}
                    action={<Button variant="fill">Add Product</Button>}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="spec-matrix-label">Type=Compact</span>
                  <EmptyState
                    type="compact"
                    title="No reviews yet"
                    description="Be the first verified owner to log durability metrics for this variant."
                    action={<Button variant="outline">Write a review</Button>}
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== → CUSTOM COMPONENTS ==================== */}
        {activePage === 'custom' && (
          <>
            <section id="custom-compare-float" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Compare Float</h2>
                <span className="spec-section__id">646:6430</span>
              </div>
              <div className="spec-stage">
                <div className="dk-compare-float" style={{ position: 'static', transform: 'none', left: 'auto', bottom: 'auto' }}>
                  <div className="dk-compare-float__tags">
                    <Tag label="Framework 13" selected onClick={() => {}} />
                    <Tag label="ThinkPad X1" selected onClick={() => {}} />
                    <Tag label="Add" onClick={() => {}} />
                  </div>
                  <div className="dk-compare-float__actions">
                    <Button variant="fill">Compare (2)</Button>
                    <IconButton variant="outline" aria-label="Save"><Smile size={18} /></IconButton>
                  </div>
                </div>
              </div>
            </section>

            <section id="custom-metrics" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Metric Box</h2>
                <span className="spec-section__id">410:385</span>
              </div>
              <div className="spec-stage">
                <div style={{ maxWidth: 520 }}><Metrics metrics={SAMPLE_PRODUCT.metrics} /></div>
              </div>
            </section>

            <section id="custom-product-card" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Product Card</h2>
                <span className="spec-section__id">459:11816</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                  <div style={{ width: 256 }}>
                    <ProductCard product={SAMPLE_PRODUCT} format="grid" isCompared={compared} isBookmarked={bookmarked} reviewCount={24} onOpen={() => {}} onToggleCompare={() => setCompared(c => !c)} onToggleBookmark={() => setBookmarked(b => !b)} />
                  </div>
                  <div style={{ flex: 1, minWidth: 420 }}>
                    <ProductCard product={SAMPLE_PRODUCT} format="list" isCompared={compared} isBookmarked={bookmarked} reviewCount={24} onOpen={() => {}} onToggleCompare={() => setCompared(c => !c)} onToggleBookmark={() => setBookmarked(b => !b)} />
                  </div>
                </div>
              </div>
            </section>

            <section id="custom-review-card" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Review Card</h2>
                <span className="spec-section__id">459:12302</span>
              </div>
              <div className="spec-stage">
                <div style={{ maxWidth: 460 }}>
                  <ReviewCard review={SAMPLE_REVIEW} viewerTier={2} onReply={() => setOpenFlow('review')} onReport={() => setOpenFlow('report-review')} />
                </div>
              </div>
            </section>

            <section id="custom-profile-bar" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Profile Bar</h2>
                <span className="spec-section__id">559:3674 · Standalone</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 582 }}>
                  <span className="spec-matrix-label">Type=Fill</span>
                  <ProfileBar handle="@alex_builds" initials="AB" tier="same" type="fill" tierLabel="Tier 1 · Everyday DIYer" />
                  <ProfileBar handle="@alex_builds" initials="AB" tier="one-diff" type="fill" tierLabel="Tier 2 · Everyday DIYer" />
                  <ProfileBar handle="@alex_builds" initials="AB" tier="two-diff" type="fill" tierLabel="Tier 3 · Everyday DIYer" />
                  <ProfileBar handle="" tier="skeleton" type="fill" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 582 }}>
                  <span className="spec-matrix-label">Type=Transparent</span>
                  <ProfileBar handle="@alex_builds" initials="AB" tier="same" type="transparent" tierLabel="Tier 1 · Everyday DIYer" />
                  <ProfileBar handle="@alex_builds" initials="AB" tier="one-diff" type="transparent" tierLabel="Tier 2 · Everyday DIYer" />
                  <ProfileBar handle="@alex_builds" initials="AB" tier="two-diff" type="transparent" tierLabel="Tier 3 · Everyday DIYer" />
                </div>
              </div>
            </section>

            <section id="custom-profile-info" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Profile Info</h2>
                <span className="spec-section__id">824:18655 · Row &amp; Column</span>
              </div>
              <div className="spec-stage" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="spec-matrix-label">Type=Row</span>
                  <ProfileInfo type="row" handle="@alex_builds" caption="Alex Chen · San Jose, CA" initials="AC" onSettings={() => {}} onFlag={() => {}} onLogOut={() => {}} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="spec-matrix-label">Type=Column</span>
                  <ProfileInfo type="column" handle="@alex_builds" caption="Alex Chen · San Jose, CA" initials="AC" onSettings={() => {}} onFlag={() => {}} onLogOut={() => {}} />
                </div>
              </div>
            </section>

            <section id="custom-filter" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Filter</h2>
                <span className="spec-section__id">773:8866 · Filters + .price-slider + .filter-metric</span>
              </div>
              <div className="spec-stage">
                <Filters
                  category={filterCat}
                  onCategoryChange={setFilterCat}
                  minPrice={filterPrice[0]}
                  maxPrice={filterPrice[1]}
                  onPriceChange={(min, max) => setFilterPrice([min, max])}
                  metrics={filterMetrics}
                  onMetricChange={(key, val) => setFilterMetrics(prev => ({ ...prev, [key]: val }))}
                  onReset={() => {
                    setFilterCat('');
                    setFilterPrice([0, 3000]);
                    setFilterMetrics({
                      monetaryRepairValue: 'any',
                      fixSpeed: 'any',
                      repairSafety: 'any',
                      repairSimplicity: 'any',
                    });
                  }}
                />
              </div>
            </section>

            <section id="custom-flows" className="spec-section">
              <div className="spec-section__head">
                <h2 className="spec-section__title">Flows</h2>
                <span className="spec-section__id">7 interactive flows</span>
              </div>
              <div className="spec-stage">
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Button variant="outline" onClick={() => setOpenFlow('auth')}>SignUp / LogIn</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('onboarding')}>Onboarding</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('add-product')}>Add Product</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('review')}>Write Review</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('add-variant')}>Add Variant</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('report-product')}>Report Product</Button>
                  <Button variant="outline" onClick={() => setOpenFlow('report-review')}>Report Review</Button>
                </div>
              </div>
            </section>
          </>
        )}

        {openFlow === 'auth' && <SignupLogin initialMode="signup" onClose={() => setOpenFlow(null)} onCompleteAuth={() => setOpenFlow(null)} />}
        {openFlow === 'onboarding' && <Onboarding onClose={() => setOpenFlow(null)} onSaveTier={() => setOpenFlow(null)} />}
        {openFlow === 'add-product' && <AddProduct existingProducts={[SAMPLE_PRODUCT]} onClose={() => setOpenFlow(null)} onOpenProduct={() => setOpenFlow(null)} onCreateProduct={() => {}} onStartReview={() => setOpenFlow('review')} />}
        {openFlow === 'review' && <ReviewFlow product={SAMPLE_PRODUCT} user={SIGNED_IN_USER} onClose={() => setOpenFlow(null)} onSubmitReview={() => {}} />}
        {openFlow === 'add-variant' && <AddVariant product={SAMPLE_PRODUCT} onClose={() => setOpenFlow(null)} onAddVariant={() => {}} />}
        {openFlow === 'report-product' && <ReportProduct product={SAMPLE_PRODUCT} onClose={() => setOpenFlow(null)} onSubmitted={() => {}} />}
        {openFlow === 'report-review' && <ReportReview review={SAMPLE_REVIEW} onClose={() => setOpenFlow(null)} onSubmitted={() => {}} />}
      </main>
    </div>
  );
};
