import React, { useState } from 'react';
import { IMAGES } from '@/data/safariniData';
import { MapPin, Shield, Zap, ChevronRight, X, Navigation, Lock } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      title: 'Welcome to SAFARINI',
      subtitle: 'Tanzania\'s Electric Ride-Hailing Platform',
      content: (
        <div className="text-center">
          <img src={IMAGES.logo} alt="SAFARINI" className="w-24 h-24 object-contain mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed">
            Experience the future of transportation with clean, affordable electric rides 
            across Dar es Salaam. Save money while saving the planet.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-xs text-gray-500">Electric First</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-xs text-gray-500">Safe & Secure</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Navigation className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500">Live Tracking</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Enable Location Access',
      subtitle: 'For the best experience',
      content: (
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-10 h-10 text-blue-600" />
          </div>
          <p className="text-gray-600 leading-relaxed mb-6">
            SAFARINI needs your location to find nearby drivers, calculate accurate fares, 
            and provide real-time tracking for your safety.
          </p>
          <div className="bg-blue-50 rounded-xl p-4 text-left space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-3 h-3 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Find nearby drivers</p>
                <p className="text-xs text-gray-500">See available vehicles around you</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Navigation className="w-3 h-3 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Real-time tracking</p>
                <p className="text-xs text-gray-500">Track your ride and share with contacts</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="w-3 h-3 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Privacy protected</p>
                <p className="text-xs text-gray-500">Your location is only shared during active rides</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'You\'re All Set!',
      subtitle: 'Start your first ride',
      content: (
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-gray-600 leading-relaxed mb-6">
            You're ready to experience affordable, eco-friendly rides with SAFARINI. 
            Enjoy 20% off your first ride with code <span className="font-bold text-blue-600">KARIBU20</span>
          </p>
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-4 text-white">
            <p className="text-sm text-blue-200 mb-1">Your promo code</p>
            <p className="text-2xl font-bold tracking-wider">KARIBU20</p>
            <p className="text-xs text-blue-300 mt-1">20% off your first ride</p>
          </div>
        </div>
      ),
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Skip button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg z-10">
          <X className="w-5 h-5 text-gray-400" />
        </button>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-xl font-bold text-gray-800 text-center mb-1">{currentStep.title}</h2>
          <p className="text-sm text-gray-400 text-center mb-8">{currentStep.subtitle}</p>
          {currentStep.content}
        </div>

        {/* Progress & Actions */}
        <div className="px-8 pb-8">
          {/* Progress dots */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-blue-600' : i < step ? 'w-4 bg-blue-300' : 'w-4 bg-gray-200'
                }`}
              ></div>
            ))}
          </div>

          {step === 1 ? (
            <div className="space-y-3">
              <button
                onClick={() => setStep(2)}
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <MapPin className="w-5 h-5" />
                Allow Location Access
              </button>
              <button
                onClick={() => setStep(2)}
                className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          ) : step === 2 ? (
            <button
              onClick={onClose}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              Start Riding
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => setStep(step + 1)}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
