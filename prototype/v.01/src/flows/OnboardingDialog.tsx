import React, { useState } from 'react';
import { ReviewerTier } from '../types/docket';
import { TIER_META } from '../data/mockData';
import { Button, DialogShell, ProgressBar } from '../components/ui/DocketPrimitives';

type OnbStep = 'q1' | 'q2a' | 'q2b' | 'q3b' | 'result';

interface OnboardingDialogProps {
  onClose: () => void;
  onSaveTier: (tier: ReviewerTier) => void;
}

const UNLOCKS: Record<ReviewerTier, string[]> = {
  1: [
    'Product pages default to your Tier 1 perspective anytime.',
    'Highlights True Cost / Year, warranty reliability, and service scores.',
    'Flags complex internal repairs upfront as Pro-Shop Recommended.',
  ],
  2: [
    'Product pages default to your Tier 2 perspective anytime.',
    'Surfaces Claimed vs. Reality specs and Easy DIY vs. Pro-Shop tags.',
    'Shows upfront whether basic screwdrivers cover common fixes.',
  ],
  3: [
    'Product pages default to your Tier 3 perspective anytime.',
    'Prioritizes Part Cost Ratio, Bricking Risk, and SKU Variant Alerts.',
    'Enables 1-click Hide Novice Setup Errors in review feeds.',
  ],
};

export const OnboardingDialog: React.FC<OnboardingDialogProps> = ({ onClose, onSaveTier }) => {
  const [step, setStep] = useState<OnbStep>('q1');
  const [q1, setQ1] = useState<'replace' | 'fix'>('fix');
  const [q2a, setQ2a] = useState<'never' | 'quick'>('never');
  const [tools, setTools] = useState<string[]>(['basic', 'precision']);
  const [repairs, setRepairs] = useState<string[]>(['plug']);
  const [tier, setTier] = useState<ReviewerTier>(2);

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    if (id === 'none') {
      setList(['none']);
      return;
    }
    const clean = list.filter(x => x !== 'none');
    setList(clean.includes(id) ? clean.filter(x => x !== id) : [...clean, id]);
  };

  const handleQ2BNext = () => {
    if (tools.length === 0 || tools.includes('none')) {
      setTier(1);
      setStep('result');
    } else if (tools.includes('solder') || tools.includes('mech')) {
      setTier(3);
      setStep('result');
    } else {
      setStep('q3b');
    }
  };

  const handleQ3BNext = () => {
    if (repairs.includes('sealed') || repairs.includes('solder')) {
      setTier(3);
    } else {
      setTier(2);
    }
    setStep('result');
  };

  const progressMap: Record<OnbStep, { label: string; pct: number }> = {
    q1: { label: 'Step 1 of 3 · 33%', pct: 33 },
    q2a: { label: 'Step 2 of 2 · 80%', pct: 80 },
    q2b: { label: 'Step 2 of 3 · 66%', pct: 66 },
    q3b: { label: 'Step 3 of 3 · 90%', pct: 90 },
    result: { label: 'Calibration Complete · 100%', pct: 100 },
  };

  return (
    <DialogShell size="md" onClose={onClose}>
      <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />

      {step === 'q1' && (
        <>
          <div>
            <h2 className="t-h6">When a device stops working, what do you usually do?</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Pick the option closest to your real instinct.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label className="dk-choice">
              <input type="radio" name="q1" checked={q1 === 'replace'} onChange={() => setQ1('replace')} />
              <span>Use a workaround, claim warranty, take it to a shop, or replace it</span>
            </label>
            <label className="dk-choice">
              <input type="radio" name="q1" checked={q1 === 'fix'} onChange={() => setQ1('fix')} />
              <span>Look up a fix (YouTube / Reddit) and try fixing it myself</span>
            </label>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={() => setStep(q1 === 'replace' ? 'q2a' : 'q2b')}>
              Continue
            </Button>
          </div>
        </>
      )}

      {step === 'q2a' && (
        <>
          <div>
            <h2 className="t-h6">Have you ever opened a device to swap a part yourself?</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>
              Examples: RAM/SSD upgrade, battery swap, or cabin air filter.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label className="dk-choice">
              <input type="radio" name="q2a" checked={q2a === 'never'} onChange={() => setQ2a('never')} />
              <span>No, never — I prefer a shop, warranty, or replacement</span>
            </label>
            <label className="dk-choice">
              <input type="radio" name="q2a" checked={q2a === 'quick'} onChange={() => setQ2a('quick')} />
              <span>Yes, simple swaps under an hour when risk is low</span>
            </label>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q1')}>Back</Button>
            <Button variant="fill" onClick={() => { setTier(q2a === 'never' ? 1 : 2); setStep('result'); }}>
              See My Tier
            </Button>
          </div>
        </>
      )}

      {step === 'q2b' && (
        <>
          <div>
            <h2 className="t-h6">Which of these tools do you own and have used?</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>Select all that apply.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['basic', 'Basic screwdrivers, Allen keys, pliers, or tape'],
              ['precision', 'Precision electronics kit or pry tools'],
              ['solder', 'Soldering iron, heat gun, or multimeter'],
              ['mech', 'Car jack, torque wrench, or mechanical tools'],
              ['none', 'None of these'],
            ].map(([id, label]) => (
              <label key={id} className="dk-choice">
                <input type="checkbox" checked={tools.includes(id)} onChange={() => toggleItem(tools, setTools, id)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q1')}>Back</Button>
            <Button variant="fill" onClick={handleQ2BNext}>Continue</Button>
          </div>
        </>
      )}

      {step === 'q3b' && (
        <>
          <div>
            <h2 className="t-h6">Which repairs have you actually completed yourself?</h2>
            <p className="t-body-sm" style={{ marginTop: 4, color: 'var(--text-caption)' }}>Select all that apply.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['sw', 'Software / driver troubleshooting or OS resets'],
              ['plug', 'Cleaning fans or swapping plug-and-play parts (RAM, SSD)'],
              ['sealed', 'Opening glued/sealed devices or swapping internal screens'],
              ['solder', 'Multi-part diagnostics or soldering components'],
            ].map(([id, label]) => (
              <label key={id} className="dk-choice">
                <input type="checkbox" checked={repairs.includes(id)} onChange={() => toggleItem(repairs, setRepairs, id)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q2b')}>Back</Button>
            <Button variant="fill" onClick={handleQ3BNext}>See My Tier</Button>
          </div>
        </>
      )}

      {step === 'result' && (
        <>
          <div>
            <h2 className="t-h5">{TIER_META[tier].title}</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              {TIER_META[tier].desc}
            </p>
          </div>
          <div
            style={{
              background: 'var(--surface-default)',
              border: '2px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <span style={{ fontWeight: 500, color: 'var(--text-heading)', fontSize: 14 }}>What this unlocks on Docket</span>
            {UNLOCKS[tier].map(line => (
              <span key={line} className="t-body-sm">• {line}</span>
            ))}
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q1')}>Retake Quiz</Button>
            <Button variant="fill" onClick={() => onSaveTier(tier)}>Save Tier & Continue</Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};
