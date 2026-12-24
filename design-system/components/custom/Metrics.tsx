import React from 'react';
import { HelpCircle } from 'lucide-react';
import { ProductMetric } from '../../types/docket';
import './CustomComponents.css';

export interface MetricsProps {
  metrics: ProductMetric[];
}

export const Metrics: React.FC<MetricsProps> = ({ metrics }) => (
  <div className="dk-metrics-grid">
    {metrics.map(m => {
      const hasScore = m.score > 0;
      const tone = !hasScore ? 'moderate' : m.score >= 8.0 ? 'good' : m.score >= 6.5 ? 'moderate' : 'bad';
      const pct = hasScore ? Math.max(8, Math.min(100, Math.round(m.score * 10))) : 0;
      return (
        <div key={m.label} className={`dk-metric dk-metric--${tone}`}>
          <div className="dk-metric__bar" style={{ width: `${pct}%` }} aria-hidden="true" />
          <div className="dk-metric__stack">
            <span className="dk-metric__label">{m.label}</span>
            <span className="dk-metric__score">{hasScore ? `${m.score.toFixed(1)}/10` : '—'}</span>
            <span className="dk-metric__summary">{m.summary}</span>
          </div>
          <HelpCircle size={20} color="var(--icon-caption)" style={{ flexShrink: 0 }} />
        </div>
      );
    })}
  </div>
);
