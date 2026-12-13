import React from 'react';
import './DocketPrimitives.css';

export interface ProsConsProps {
  pro: string;
  con: string;
  padding?: 'none' | 'lg';
}

export const ProsCons: React.FC<ProsConsProps> = ({ pro, con, padding = 'none' }) => (
  <div className={`dk-pros-cons ${padding === 'lg' ? 'dk-pros-cons--padded' : ''}`}>
    <div className="dk-pros-cons__row dk-pros-cons__row--pro">{pro}</div>
    <div className="dk-pros-cons__row dk-pros-cons__row--con">{con}</div>
  </div>
);
