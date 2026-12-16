import React, { useState } from 'react';
import { ReviewerTier, TIER_META } from '../../types/docket';
import { Button, CheckboxLabel, DialogShell, InfoCard, ProgressBar, RadioButtonLabel } from '../ui';

type OnbStep = 'q1' | 'q2a' | 'q2b' | 'q3b' | 'result';

export interface OnboardingProps {
  isGuest?: boolean;
  onClose: () => void;
  onSaveTier: (tier: ReviewerTier) => void;
  onCreateAccount?: (tier: ReviewerTier) => void;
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

export const Onboarding: React.FC<OnboardingProps> = ({
  isGuest = false,
  onClose,
  onSaveTier,
  onCreateAccount,
}) => {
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
    <DialogShell flow="onboarding" onClose={onClose}>
      {step === 'q1' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">When a device stops working, what do you usually do?</h2>
              <p className="t-body-sm dk-flow-subtitle">Pick the option closest to your real instinct.</p>
            </div>
            <div className="dk-flow-body">
              <RadioButtonLabel
                name="q1"
                checked={q1 === 'replace'}
                onChange={() => setQ1('replace')}
                label="Use a workaround, claim warranty, take it to a shop, or replace it"
              />
              <RadioButtonLabel
                name="q1"
                checked={q1 === 'fix'}
                onChange={() => setQ1('fix')}
                label="Look up a fix (YouTube / Reddit) and try fixing it myself"
              />
            </div>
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
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Have you ever opened a device to swap a part yourself?</h2>
              <p className="t-body-sm dk-flow-subtitle">
                Examples: RAM/SSD upgrade, battery swap, or cabin air filter.
              </p>
            </div>
            <div className="dk-flow-body">
              <RadioButtonLabel
                name="q2a"
                checked={q2a === 'never'}
                onChange={() => setQ2a('never')}
                label="No, never — I prefer a shop, warranty, or replacement"
              />
              <RadioButtonLabel
                name="q2a"
                checked={q2a === 'quick'}
                onChange={() => setQ2a('quick')}
                label="Yes, simple swaps under an hour when risk is low"
              />
            </div>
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
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Which of these tools do you own and have used?</h2>
              <p className="t-body-sm dk-flow-subtitle">Select all that apply.</p>
            </div>
            <div className="dk-flow-body">
              {[
                ['basic', 'Basic screwdrivers, Allen keys, pliers, or tape'],
                ['precision', 'Precision electronics kit or pry tools'],
                ['solder', 'Soldering iron, heat gun, or multimeter'],
                ['mech', 'Car jack, torque wrench, or mechanical tools'],
                ['none', 'None of these'],
              ].map(([id, label]) => (
                <CheckboxLabel
                  key={id}
                  checked={tools.includes(id)}
                  onChange={() => toggleItem(tools, setTools, id)}
                  label={label}
                />
              ))}
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q1')}>Back</Button>
            <Button variant="fill" onClick={handleQ2BNext}>Continue</Button>
          </div>
        </>
      )}

      {step === 'q3b' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h6">Which repairs have you actually completed yourself?</h2>
              <p className="t-body-sm dk-flow-subtitle">Select all that apply.</p>
            </div>
            <div className="dk-flow-body">
              {[
                ['sw', 'Software / driver troubleshooting or OS resets'],
                ['plug', 'Cleaning fans or swapping plug-and-play parts (RAM, SSD)'],
                ['sealed', 'Opening glued/sealed devices or swapping internal screens'],
                ['solder', 'Multi-part diagnostics or soldering components'],
              ].map(([id, label]) => (
                <CheckboxLabel
                  key={id}
                  checked={repairs.includes(id)}
                  onChange={() => toggleItem(repairs, setRepairs, id)}
                  label={label}
                />
              ))}
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q2b')}>Back</Button>
            <Button variant="fill" onClick={handleQ3BNext}>See My Tier</Button>
          </div>
        </>
      )}

      {step === 'result' && (
        <>
          <div className="dk-flow-content">
            <ProgressBar label={progressMap[step].label} percent={progressMap[step].pct} />
            <div className="dk-flow-header">
              <h2 className="t-h5">{TIER_META[tier].title}</h2>
              <p className="t-body-sm dk-flow-subtitle">{TIER_META[tier].desc}</p>
            </div>
            <div className="dk-flow-body dk-flow-body--8">
              <InfoCard
                inline
                type="info"
                tone="info"
                title="What this unlocks on Docket"
                pillLabel={TIER_META[tier].short}
              >
                {UNLOCKS[tier].map(line => (
                  <span key={line} className="t-body-sm">• {line}</span>
                ))}
              </InfoCard>
            </div>
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('q1')}>Retake Quiz</Button>
            {isGuest && onCreateAccount && (
              <Button variant="outline" onClick={() => onCreateAccount(tier)}>
                Create Account
              </Button>
            )}
            <Button variant="fill" onClick={() => onSaveTier(tier)}>
              {isGuest ? 'Apply Tier' : 'Save Tier & Continue'}
            </Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const OnboardingDialog = Onboarding;
