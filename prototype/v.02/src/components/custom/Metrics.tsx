import React from 'react';
import { HelpCircle } from 'lucide-react';
import { ProductMetric } from '../../types/docket';
import './CustomComponents.css';

export const Metrics: React.FC<{ metrics: ProductMetric[] }> = ({ metrics }) => (
  <div className="dk-metrics-grid">
    {metrics.map(m => {
      const tone = m.score >= 8.0 ? 'good' : m.score >= 6.5 ? 'moderate' : 'bad';
      return (
        <div key={m.label} className={`dk-metric dk-metric--${tone}`}>
          <div className="dk-metric__top">
            <span className="dk-metric__label">{m.label}</span>
            <HelpCircle size={13} color="var(--icon-caption)" />
          </div>
          <span className="dk-metric__score">{m.score.toFixed(1)}/10</span>
          <p className="dk-metric__summary">{m.summary}</p>
        </div>
      );
    })}
  </div>
);
