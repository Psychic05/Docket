import React, { useState } from 'react';
import { Button, DialogShell, Input } from '../ui';

type AuthStep = 'entry' | 'verify' | 'password' | 'username' | 'success';

export interface SignupLoginProps {
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onCompleteAuth: (payload: { name: string; handle: string; email: string; startOnboarding: boolean }) => void;
}

export const SignupLogin: React.FC<SignupLoginProps> = ({ initialMode, onClose, onCompleteAuth }) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [step, setStep] = useState<AuthStep>('entry');
  const [contact, setContact] = useState('');
  const [code, setCode] = useState('482910');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('alex_chen');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const isEmail = contact.includes('@') || !contact.trim();

  const handleOAuth = (provider: string) => {
    setError('');
    if (mode === 'login') {
      onCompleteAuth({
        name: 'Alex Chen',
        handle: '@alex_chen',
        email: `alex.chen@${provider.toLowerCase()}.com`,
        startOnboarding: false,
      });
    } else {
      setContact(`alex.chen@${provider.toLowerCase()}.com`);
      setStep('username');
    }
  };

  const handleEntrySubmit = () => {
    if (!contact.trim()) {
      setError('Enter your email, phone number, or username.');
      return;
    }
    setError('');
    if (mode === 'login') {
      onCompleteAuth({
        name: 'Alex Chen',
        handle: contact.startsWith('@') ? contact : '@alex_chen',
        email: contact.includes('@') ? contact : 'alex.chen@docket.app',
        startOnboarding: false,
      });
    } else {
      if (!agreed) {
        setError('Please agree to post honest, firsthand reviews.');
        return;
      }
      setStep('verify');
    }
  };

  const handlePasswordSubmit = () => {
    if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
      setError('Password must be at least 8 characters and include 1 letter and 1 number.');
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }
    setError('');
    setStep('username');
  };

  const handleUsernameSubmit = () => {
    if (!username.trim()) {
      setError('Choose a username to continue.');
      return;
    }
    setError('');
    setStep('success');
  };

  return (
    <DialogShell flow="signup" onClose={onClose}>
      {step === 'entry' && (
        <>
          <div>
            <h2 className="t-h4">{mode === 'signup' ? 'Join Docket' : 'Welcome back'}</h2>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, borderBottom: '2px solid var(--border-default)' }}>
              <button
                type="button"
                onClick={() => { setMode('signup'); setError(''); }}
                style={{
                  background: 'none', border: 'none', padding: '8px 0', cursor: 'pointer', fontSize: 14,
                  color: mode === 'signup' ? 'var(--text-action)' : 'var(--text-caption)',
                  borderBottom: mode === 'signup' ? '2px solid var(--border-action)' : '2px solid transparent',
                  marginBottom: -2, fontWeight: mode === 'signup' ? 500 : 400,
                }}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                style={{
                  background: 'none', border: 'none', padding: '8px 0', cursor: 'pointer', fontSize: 14,
                  color: mode === 'login' ? 'var(--text-action)' : 'var(--text-caption)',
                  borderBottom: mode === 'login' ? '2px solid var(--border-action)' : '2px solid transparent',
                  marginBottom: -2, fontWeight: mode === 'login' ? 500 : 400,
                }}
              >
                Log In
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button variant="outline" fullWidth onClick={() => handleOAuth('Google')}>
              Continue with Google
            </Button>
            <Button variant="outline" fullWidth onClick={() => handleOAuth('Apple')}>
              Continue with Apple
            </Button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 2, background: 'var(--border-default)' }} />
            <span className="t-caption">OR</span>
            <div style={{ flex: 1, height: 2, background: 'var(--border-default)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input
              label={mode === 'signup' ? 'Email or phone number' : 'Email, phone, or username'}
              value={contact}
              onChange={setContact}
              placeholder={mode === 'signup' ? 'you@example.com' : 'you@example.com or @handle'}
              error={error}
            />
            {mode === 'login' && (
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="Enter password"
              />
            )}
            {mode === 'signup' && (
              <label className="dk-choice" style={{ fontSize: 12 }}>
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span>I agree to post honest, firsthand reviews.</span>
              </label>
            )}
          </div>

          <div className="dk-dialog__actions">
            <Button variant="fill" onClick={handleEntrySubmit}>
              {mode === 'signup' ? 'Create Account' : 'Log In'}
            </Button>
          </div>
        </>
      )}

      {step === 'verify' && (
        <>
          <div>
            <h2 className="t-h5">Verification</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              A verification code has been sent to your {isEmail ? 'email' : 'number'} ({contact}).
            </p>
          </div>
          <Input label="Verification code" value={code} onChange={setCode} placeholder="6-digit code" />
          <Button variant="transparent" size="sm" style={{ alignSelf: 'flex-start', paddingLeft: 0 }} onClick={() => setCode('482910')}>
            Resend Code
          </Button>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('entry')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('password')}>Confirm Code</Button>
          </div>
        </>
      )}

      {step === 'password' && (
        <>
          <div>
            <h2 className="t-h5">Choose a password</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              Password must be at least 8 characters, including 1 letter and 1 number.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="Enter password" error={error} />
            <Input label="Confirm password" type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Re-enter password" />
          </div>
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('verify')}>Back</Button>
            <Button variant="fill" onClick={handlePasswordSubmit}>Confirm Password</Button>
          </div>
        </>
      )}

      {step === 'username' && (
        <>
          <div>
            <h2 className="t-h5">Choose a username</h2>
            <p className="t-body-sm" style={{ marginTop: 6, color: 'var(--text-caption)' }}>
              Shown on your reviews, replies, and profile.
            </p>
          </div>
          <Input label="Username" value={username} onChange={setUsername} placeholder="e.g. alex_chen" error={error} />
          <div className="dk-dialog__actions">
            <Button variant="outline" onClick={() => setStep('entry')}>Back</Button>
            <Button variant="fill" onClick={handleUsernameSubmit}>Confirm Username</Button>
          </div>
        </>
      )}

      {step === 'success' && (
        <>
          <div>
            <h2 className="t-h5">Your account has been created</h2>
            <p className="t-body-sm" style={{ marginTop: 8, color: 'var(--text-caption)' }}>
              Set up your Reviewer Tier now so product pages match your repair comfort level, or jump straight into Docket.
            </p>
          </div>
          <div className="dk-dialog__actions">
            <Button
              variant="outline"
              onClick={() =>
                onCompleteAuth({
                  name: 'Alex Chen',
                  handle: `@${username.replace(/^@/, '')}`,
                  email: contact || 'alex.chen@docket.app',
                  startOnboarding: false,
                })
              }
            >
              Skip for now
            </Button>
            <Button
              variant="fill"
              onClick={() =>
                onCompleteAuth({
                  name: 'Alex Chen',
                  handle: `@${username.replace(/^@/, '')}`,
                  email: contact || 'alex.chen@docket.app',
                  startOnboarding: true,
                })
              }
            >
              Start Onboarding
            </Button>
          </div>
        </>
      )}
    </DialogShell>
  );
};

export const AuthDialog = SignupLogin;
