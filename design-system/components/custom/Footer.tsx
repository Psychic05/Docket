import React from 'react';
import { ScreenRoute } from '../../types/docket';
import { Link } from '../ui';
import './CustomComponents.css';

export interface FooterProps {
  onNavigate: (r: ScreenRoute) => void;
  onAddProduct: () => void;
  onResetDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onAddProduct, onResetDemo }) => (
  <footer className="dk-footer">
    <div className="dk-footer__inner">
      <div className="dk-footer__top">
        <span className="dk-footer__brand">Docket</span>

        <div className="dk-footer__cols">
          <div className="dk-footer__col">
            <span className="dk-footer__col-title">PRODUCT</span>
            <Link variant="default" iconRight={false} onClick={() => onNavigate({ name: 'compare' })}>Compare</Link>
            <Link variant="default" iconRight={false} onClick={onAddProduct}>New Product</Link>
            <Link variant="default" iconRight={false} onClick={onResetDemo}>Methodology</Link>
          </div>
          <div className="dk-footer__col">
            <span className="dk-footer__col-title">CATEGORIES</span>
            <Link variant="default" iconRight={false} onClick={() => onNavigate({ name: 'search', query: '', category: 'Audio' })}>Headphones</Link>
            <Link variant="default" iconRight={false} onClick={() => onNavigate({ name: 'search', query: '', category: 'Laptops' })}>Laptops</Link>
            <Link variant="default" iconRight={false} onClick={() => onNavigate({ name: 'search', query: '', category: 'Home' })}>Chairs</Link>
            <Link variant="default" iconRight={false} onClick={() => onNavigate({ name: 'search', query: '', category: 'Monitors' })}>Monitors</Link>
          </div>
        </div>
      </div>

      <div className="dk-footer__bottom">
        <span>© 2026 Docket.</span>
      </div>
    </div>
  </footer>
);
