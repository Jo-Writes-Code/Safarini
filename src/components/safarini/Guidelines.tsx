import React, { useState } from 'react';
import { riderGuidelines, driverGuidelines } from '@/data/safariniData';
import { X, Shield, ChevronDown, ChevronUp, BookOpen, AlertTriangle, CheckCircle } from 'lucide-react';

interface GuidelinesProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'rider' | 'driver';
}

const Guidelines: React.FC<GuidelinesProps> = ({ isOpen, onClose, defaultTab = 'rider' }) => {
  const [activeTab, setActiveTab] = useState<'rider' | 'driver'>(defaultTab);
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  if (!isOpen) return null;

  const guidelines = activeTab === 'rider' ? riderGuidelines : driverGuidelines;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6" />
              <h2 className="text-xl font-bold">Guidelines & Rules</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          {/* Tabs */}
          <div className="flex bg-blue-500/30 rounded-xl p-1">
            <button
              onClick={() => { setActiveTab('rider'); setExpandedSection(0); }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'rider' ? 'bg-white text-blue-600' : 'text-blue-100 hover:text-white'
              }`}
            >
              Rider Guidelines
            </button>
            <button
              onClick={() => { setActiveTab('driver'); setExpandedSection(0); }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'driver' ? 'bg-white text-blue-600' : 'text-blue-100 hover:text-white'
              }`}
            >
              Driver Guidelines
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[55vh]">
          <div className="space-y-3">
            {guidelines.map((section, index) => (
              <div key={index} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      index === 0 ? 'bg-red-50 text-red-500' :
                      index === 1 ? 'bg-blue-50 text-blue-500' :
                      index === 2 ? 'bg-green-50 text-green-500' :
                      'bg-yellow-50 text-yellow-500'
                    }`}>
                      {index === 0 ? <AlertTriangle className="w-4 h-4" /> :
                       index === 1 ? <BookOpen className="w-4 h-4" /> :
                       <CheckCircle className="w-4 h-4" />}
                    </div>
                    <span className="font-semibold text-gray-800">{section.title}</span>
                  </div>
                  {expandedSection === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                {expandedSection === index && (
                  <div className="px-4 pb-4">
                    <ul className="space-y-2.5">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-bold text-blue-600">{i + 1}</span>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-6 bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-blue-800 mb-2">
              {activeTab === 'rider' ? 'Your Safety Matters' : 'Driver Support'}
            </h4>
            <p className="text-sm text-blue-600">
              {activeTab === 'rider'
                ? 'SAFARINI is committed to providing safe, reliable rides. All drivers are verified and vehicles are regularly inspected. In case of emergency, use the SOS button in the app.'
                : 'Need help? Our driver support team is available 24/7. Contact us through the app or call our hotline at +255 222 000 000. We\'re here to help you succeed.'}
            </p>
          </div>

          {/* Terms Agreement */}
          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500 text-center">
              By using SAFARINI, you agree to our Terms of Service and Privacy Policy. 
              Last updated: February 2026.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default Guidelines;
