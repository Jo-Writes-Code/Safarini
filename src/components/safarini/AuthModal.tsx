import React, { useState, useRef, useEffect } from 'react';
import { IMAGES } from '@/data/safariniData';
import { X, Phone, Mail, ArrowRight, ArrowLeft, Loader2, AlertCircle, CheckCircle, User, Eye, EyeOff } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  signUpWithPhone: (phone: string) => Promise<any>;
  verifyPhoneOtp: (phone: string, token: string) => Promise<any>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<any>;
  signInWithEmail: (email: string, password: string) => Promise<any>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
}

type AuthStep = 'choose' | 'phone-input' | 'phone-otp' | 'email-signin' | 'email-signup' | 'success';

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  signUpWithPhone,
  verifyPhoneOtp,
  signUpWithEmail,
  signInWithEmail,
  loading,
  error,
  clearError,
}) => {
  const [step, setStep] = useState<AuthStep>('choose');
  const [phone, setPhone] = useState('+255');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setTimeout(() => {
        setStep('choose');
        setPhone('+255');
        setOtp(['', '', '', '', '', '']);
        setEmail('');
        setPassword('');
        setFullName('');
        setLocalError('');
        clearError();
      }, 300);
    }
  }, [isOpen, clearError]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  if (!isOpen) return null;

  const handlePhoneSubmit = async () => {
    setLocalError('');
    if (phone.length < 10) {
      setLocalError('Please enter a valid Tanzanian phone number');
      return;
    }
    const result = await signUpWithPhone(phone);
    if (result.success) {
      setStep('phone-otp');
      setResendTimer(60);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all digits entered
    if (newOtp.every(d => d !== '') && newOtp.join('').length === 6) {
      handleVerifyOtp(newOtp.join(''));
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async (otpCode?: string) => {
    setLocalError('');
    const code = otpCode || otp.join('');
    if (code.length !== 6) {
      setLocalError('Please enter the complete 6-digit code');
      return;
    }
    const result = await verifyPhoneOtp(phone, code);
    if (result.success) {
      setStep('success');
      setTimeout(() => onClose(), 1500);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    await signUpWithPhone(phone);
    setResendTimer(60);
    setOtp(['', '', '', '', '', '']);
  };

  const handleEmailSignIn = async () => {
    setLocalError('');
    if (!email || !password) {
      setLocalError('Please fill in all fields');
      return;
    }
    const result = await signInWithEmail(email, password);
    if (result.success) {
      setStep('success');
      setTimeout(() => onClose(), 1500);
    }
  };

  const handleEmailSignUp = async () => {
    setLocalError('');
    if (!fullName || !email || !password) {
      setLocalError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    const result = await signUpWithEmail(email, password, fullName);
    if (result.success) {
      if (result.needsConfirmation) {
        setLocalError('');
        setStep('success');
        setTimeout(() => onClose(), 2000);
      } else {
        setStep('success');
        setTimeout(() => onClose(), 1500);
      }
    }
  };

  const displayError = localError || error;

  const goBack = () => {
    setLocalError('');
    clearError();
    if (step === 'phone-otp') setStep('phone-input');
    else if (step === 'email-signup') setStep('email-signin');
    else setStep('choose');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white text-center">
          {step !== 'choose' && step !== 'success' && (
            <button
              onClick={goBack}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img src={IMAGES.logo} alt="SAFARINI" className="w-12 h-12 object-contain mx-auto mb-3" />
          <h2 className="text-xl font-bold">
            {step === 'choose' && 'Welcome to SAFARINI'}
            {step === 'phone-input' && 'Enter Your Phone'}
            {step === 'phone-otp' && 'Verify Your Number'}
            {step === 'email-signin' && 'Sign In with Email'}
            {step === 'email-signup' && 'Create Account'}
            {step === 'success' && 'Welcome!'}
          </h2>
          <p className="text-sm text-blue-200 mt-1">
            {step === 'choose' && 'Sign in to save locations & track rides'}
            {step === 'phone-input' && 'We\'ll send you a verification code'}
            {step === 'phone-otp' && `Code sent to ${phone}`}
            {step === 'email-signin' && 'Use your email and password'}
            {step === 'email-signup' && 'Join the electric mobility revolution'}
            {step === 'success' && 'You\'re all set to ride!'}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Error Display */}
          {displayError && step !== 'success' && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-600">{displayError}</p>
            </div>
          )}

          {/* Step: Choose Method */}
          {step === 'choose' && (
            <div className="space-y-3">
              <button
                onClick={() => { clearError(); setStep('phone-input'); }}
                className="w-full flex items-center gap-4 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl border-2 border-blue-200 transition-colors group"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-800">Phone Number</p>
                  <p className="text-xs text-gray-500">Recommended for Tanzania</p>
                </div>
                <ArrowRight className="w-5 h-5 text-blue-400" />
              </button>

              <button
                onClick={() => { clearError(); setStep('email-signin'); }}
                className="w-full flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-gray-200 transition-colors group"
              >
                <div className="w-12 h-12 bg-gray-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-800">Email Address</p>
                  <p className="text-xs text-gray-500">Sign in or create account</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </button>

              <p className="text-xs text-gray-400 text-center pt-2">
                By continuing, you agree to SAFARINI's Terms of Service and Privacy Policy
              </p>
            </div>
          )}

          {/* Step: Phone Input */}
          {step === 'phone-input' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 flex-shrink-0">
                    <span className="text-lg">🇹🇿</span>
                    <span>+255</span>
                  </div>
                  <input
                    type="tel"
                    placeholder="7XX XXX XXX"
                    value={phone.replace('+255', '')}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 9);
                      setPhone('+255' + val);
                    }}
                    className="flex-1 px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    autoFocus
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Enter your Tanzanian mobile number (e.g., 712 345 678)
                </p>
              </div>

              <button
                onClick={handlePhoneSubmit}
                disabled={loading || phone.length < 12}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Sending code...</>
                ) : (
                  <><ArrowRight className="w-5 h-5" /> Send Verification Code</>
                )}
              </button>
            </div>
          )}

          {/* Step: Phone OTP */}
          {step === 'phone-otp' && (
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block text-center">
                  Enter the 6-digit code
                </label>
                <div className="flex justify-center gap-2">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => { otpRefs.current[i] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="w-12 h-14 text-center text-xl font-bold bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors"
                      autoFocus={i === 0}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleVerifyOtp()}
                disabled={loading || otp.some(d => !d)}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Verifying...</>
                ) : (
                  <>Verify & Sign In</>
                )}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Didn't receive the code?{' '}
                  {resendTimer > 0 ? (
                    <span className="text-gray-400">Resend in {resendTimer}s</span>
                  ) : (
                    <button
                      onClick={handleResendOtp}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      Resend Code
                    </button>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Step: Email Sign In */}
          {step === 'email-signin' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEmailSignIn()}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                onClick={handleEmailSignIn}
                disabled={loading || !email || !password}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Signing in...</>
                ) : (
                  <>Sign In</>
                )}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Don't have an account?{' '}
                  <button
                    onClick={() => { clearError(); setLocalError(''); setStep('email-signup'); }}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Create one
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* Step: Email Sign Up */}
          {step === 'email-signup' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEmailSignUp()}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                onClick={handleEmailSignUp}
                disabled={loading || !fullName || !email || !password}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Creating account...</>
                ) : (
                  <>Create Account</>
                )}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Already have an account?{' '}
                  <button
                    onClick={() => { clearError(); setLocalError(''); setStep('email-signin'); }}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* Step: Success */}
          {step === 'success' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Karibu SAFARINI!</h3>
              <p className="text-sm text-gray-500">Your account is ready. Enjoy your rides!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
