import React from 'react';
import { ScreenRoute } from '../../types/docket';
import './CustomComponents.css';

export const Footer: React.FC<{
  onNavigate: (r: ScreenRoute) => void;
  onAddProduct: () => void;
  onResetDemo: () => void;
}> = ({ onNavigate, onAddProduct, onResetDemo }) => (
  <footer className="dk-footer">
    <div className="dk-footer__inner">
      <div className="dk-footer__top">
        <span className="t-h5" style={{ fontWeight: 400 }}>Docket</span>

        <div className="dk-footer__cols">
          <div className="dk-footer__col">
            <span className="dk-footer__col-title">PRODUCT</span>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '' })}>Browse</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'compare' })}>Compare</button>
            <button type="button" className="dk-footer__link" onClick={onAddProduct}>New Product/Variant</button>
            <button type="button" className="dk-footer__link" onClick={onResetDemo}>Reset Demo Data</button>
          </div>
          <div className="dk-footer__col">
            <span className="dk-footer__col-title">CATEGORIES</span>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Laptops' })}>Laptops</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Audio' })}>Audio</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Kitchen' })}>Kitchen</button>
            <button type="button" className="dk-footer__link" onClick={() => onNavigate({ name: 'search', query: '', category: 'Home' })}>Home</button>
          </div>
        </div>
      </div>

      <div className="dk-footer__bottom">
        <span>© 2026 Docket.</span>
        <span>Firsthand owner durability dossiers</span>
      </div>
    </div>
  </footer>
);
