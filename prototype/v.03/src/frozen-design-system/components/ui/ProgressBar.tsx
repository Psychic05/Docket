import React from 'react';
import './DocketPrimitives.css';

export interface ProgressBarProps {
  label: string;
  percent: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ label, percent }) => (
  <div className="dk-progress">
    <span className="dk-progress__label">{label}</span>
    <div className="dk-progress__track">
      <div className="dk-progress__fill" style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
    </div>
  </div>
);
