import React from 'react';
import './DocketPrimitives.css';

export interface ProsConsProps {
  pro: string;
  con: string;
}

export const ProsCons: React.FC<ProsConsProps> = ({ pro, con }) => (
  <div className="dk-pros-cons">
    <div className="dk-pros-cons__row dk-pros-cons__row--pro">
      <strong>Pro:</strong> <span>{pro}</span>
    </div>
    <div className="dk-pros-cons__row dk-pros-cons__row--con">
      <strong>Con:</strong> <span>{con}</span>
    </div>
  </div>
);
