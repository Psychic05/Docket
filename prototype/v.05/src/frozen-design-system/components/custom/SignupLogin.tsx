import React, { useState } from 'react';
import { Button, CheckboxLabel, DialogShell, Input, TabBar } from '../ui';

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
        <div className="dk-signup-step">
          <h2 className="t-h4" style={{ paddingRight: 40 }}>
            {mode === 'signup' ? 'Join Docket' : 'Log In'}
          </h2>

          <TabBar
            value={mode}
            onChange={v => { setMode(v as 'signup' | 'login'); setError(''); }}
            tabs={[
              { value: 'signup', label: 'Create Account' },
              { value: 'login', label: 'Log In' },
            ]}
          />

          <div className="dk-flow-body dk-flow-body--20">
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

          {mode === 'signup' ? (
            <>
              <Input
                value={contact}
                onChange={setContact}
                placeholder="Email or Number"
                aria-label="Email or Number"
                error={error}
              />
              <CheckboxLabel
                checked={agreed}
                onChange={setAgreed}
                label="I agree to post honest, firsthand reviews"
              />
            </>
          ) : (
            <div className="dk-flow-body dk-flow-body--20">
              <Input
                value={contact}
                onChange={setContact}
                placeholder="Email or number or username"
                aria-label="Email or number or username"
                error={error}
              />
              <Input
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="Password"
                aria-label="Password"
              />
            </div>
          )}

          <div className="dk-dialog__actions" style={{ gap: 10 }}>
            <Button variant="fill" onClick={handleEntrySubmit}>
              {mode === 'signup' ? 'Create Account' : 'Log In'}
            </Button>
          </div>
        </div>
      )}

      {step === 'verify' && (
        <div className="dk-signup-step dk-signup-step--anchored">
          <div className="dk-signup-step__body">
            <h2 className="t-h6">Verification</h2>
            <p className="t-body-md dk-flow-subtitle">
              A verification code has been sent to your {isEmail ? 'email' : 'number'}.
            </p>
            <div className="dk-flow-body dk-flow-body--10">
              <Input value={code} onChange={setCode} placeholder="6-digit code" aria-label="Verification code" />
              <Button variant="transparent" style={{ alignSelf: 'flex-start' }} onClick={() => setCode('482910')}>
                Resend Code
              </Button>
            </div>
          </div>
          <div className="dk-dialog__actions" style={{ gap: 10 }}>
            <Button variant="outline" onClick={() => setStep('entry')}>Back</Button>
            <Button variant="fill" onClick={() => setStep('password')}>Confirm Code</Button>
          </div>
        </div>
      )}

      {step === 'password' && (
        <div className="dk-signup-step dk-signup-step--anchored">
          <div className="dk-signup-step__body">
            <h2 className="t-h6">Choose a password</h2>
            <p className="t-body-md dk-flow-subtitle">
              Password must be at least 8 characters, including 1 letter and 1 number.
            </p>
            <div className="dk-flow-body dk-flow-body--20">
              <Input type="password" value={password} onChange={setPassword} placeholder="Password" aria-label="Password" error={error} />
              <Input type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Confirm password" aria-label="Confirm password" />
            </div>
          </div>
          <div className="dk-dialog__actions" style={{ gap: 10 }}>
            <Button variant="outline" onClick={() => setStep('verify')}>Back</Button>
            <Button variant="fill" onClick={handlePasswordSubmit}>Confirm Password</Button>
          </div>
        </div>
      )}

      {step === 'username' && (
        <div className="dk-signup-step dk-signup-step--anchored">
          <div className="dk-signup-step__body">
            <h2 className="t-h6">Choose a username</h2>
            <p className="t-body-md dk-flow-subtitle">
              Will be shown on your reviews and profile.
            </p>
            <div className="dk-flow-body dk-flow-body--20">
              <Input value={username} onChange={setUsername} placeholder="e.g. alex_chen" aria-label="Username" error={error} />
            </div>
          </div>
          <div className="dk-dialog__actions" style={{ gap: 10 }}>
            <Button variant="outline" onClick={() => setStep('entry')}>Back</Button>
            <Button variant="fill" onClick={handleUsernameSubmit}>Confirm Username</Button>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="dk-signup-step dk-signup-step--anchored">
          <div className="dk-signup-step__body dk-signup-step__body--success">
            <h2 className="t-h5">Your account has been created</h2>
            <p className="t-body-md dk-flow-subtitle">
              Now you can start a quick onboarding to get your tier or jump straight to home.
            </p>
          </div>
          <div className="dk-dialog__actions" style={{ gap: 10 }}>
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
              Home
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
              Continue to Onboarding
            </Button>
          </div>
        </div>
      )}
    </DialogShell>
  );
};

export const AuthDialog = SignupLogin;
