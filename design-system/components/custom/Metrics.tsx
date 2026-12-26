import React from 'react';
import { HelpCircle } from 'lucide-react';
import { ProductMetric } from '../../types/docket';
import './CustomComponents.css';

export interface MetricsProps {
  metrics: ProductMetric[];
}

const METRIC_HELP: Record<string, string> = {
  'Repair Safety': 'How low the risk is of breaking or damaging the device while fixing it.',
  'Fix Speed': 'How quickly common repairs can be done without long downtime.',
  'Repair Simplicity': 'Whether basic household tools work, or specialized skills are needed.',
  'Monetary Repair Value': 'Whether replacement parts are affordable compared to buying new.',
};

export const Metrics: React.FC<MetricsProps> = ({ metrics }) => (
  <div className="dk-metrics-grid">
    {metrics.map(m => {
      const hasScore = m.score > 0;
      const tone = !hasScore ? 'moderate' : m.score >= 8.0 ? 'good' : m.score >= 6.5 ? 'moderate' : 'bad';
      const pct = hasScore ? Math.max(8, Math.min(100, Math.round(m.score * 10))) : 0;
      const helpText = METRIC_HELP[m.label] || 'Owner-rated score out of 10 based on real-world use.';
      return (
        <div key={m.label} className={`dk-metric dk-metric--${tone}`}>
          <div className="dk-metric__bar" style={{ width: `${pct}%` }} aria-hidden="true" />
          <div className="dk-metric__stack">
            <span className="dk-metric__label">{m.label}</span>
            <span className="dk-metric__score">{hasScore ? `${m.score.toFixed(1)}/10` : '—'}</span>
            <span className="dk-metric__summary">{m.summary}</span>
          </div>
          <span
            className="dk-metric__help"
            tabIndex={0}
            role="button"
            aria-label={`What ${m.label} means: ${helpText}`}
          >
            <HelpCircle size={20} color="var(--icon-caption)" aria-hidden="true" />
            <span className="dk-metric__tooltip" role="tooltip">
              {helpText}
            </span>
          </span>
        </div>
      );
    })}
  </div>
);
