import React from 'react';
import { ScreenRoute } from '../../types/docket';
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
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '' })}>Browse</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'compare' })}>Compare</button>
            <button type="button" className="dk-footer__link" onClick={onAddProduct}>New Product/Variant</button>
            <button type="button" className="dk-footer__link" onClick={onResetDemo}>Methodology</button>
          </div>
          <div className="dk-footer__col">
            <span className="dk-footer__col-title">CATEGORIES</span>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Laptops' })}>Ultrabooks</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Audio' })}>ANC Headphones</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Kitchen' })}>Kitchen</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Home' })}>Home</button>
          </div>
        </div>
      </div>

      <div className="dk-footer__bottom">
        <span>© 2026 Docket.</span>
      </div>
    </div>
  </footer>
);
