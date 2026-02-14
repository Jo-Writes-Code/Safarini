import React, { useState } from 'react';
import { IMAGES } from '@/data/safariniData';
import { Mail, Phone, MapPin, Zap, ArrowRight, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: string) => void;
  setActiveApp: (app: 'rider' | 'driver') => void;
  onOpenGuidelines: () => void;
}

const Footer: React.FC<FooterProps> = ({ setActiveSection, setActiveApp, onOpenGuidelines }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Stay Updated with SAFARINI</h3>
              <p className="text-blue-200 text-sm">Get the latest news, promotions, and electric mobility updates</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 text-sm focus:outline-none focus:border-white/40"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold text-sm hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
                {!subscribed && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={IMAGES.logo} alt="SAFARINI" className="w-10 h-10 object-contain" />
              <div>
                <h4 className="text-lg font-bold">SAFARINI</h4>
                <p className="text-xs text-gray-400">Electric Mobility</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Tanzania's first electric-first ride-hailing platform. Clean, affordable, and reliable transportation for everyone.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Rider */}
          <div>
            <h4 className="font-semibold text-white mb-4">For Riders</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => { setActiveApp('rider'); setActiveSection('book'); }} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Book a Ride
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveApp('rider'); setActiveSection('delivery'); }} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Delivery Services
                </button>
              </li>
              <li>
                <button onClick={onOpenGuidelines} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Rider Guidelines
                </button>
              </li>
              <li>
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  Safety Features
                </button>
              </li>
              <li>
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Driver */}
          <div>
            <h4 className="font-semibold text-white mb-4">For Drivers</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => { setActiveApp('driver'); setActiveSection('dashboard'); }} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Driver Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveApp('driver'); setActiveSection('earnings'); }} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Earnings
                </button>
              </li>
              <li>
                <button onClick={onOpenGuidelines} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Driver Guidelines
                </button>
              </li>
              <li>
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  Sign Up to Drive
                </button>
              </li>
              <li>
                <button className="text-sm text-gray-400 hover:text-white transition-colors">
                  Vehicle Requirements
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><button className="text-sm text-gray-400 hover:text-white transition-colors">About Us</button></li>
              <li><button className="text-sm text-gray-400 hover:text-white transition-colors">Careers</button></li>
              <li><button className="text-sm text-gray-400 hover:text-white transition-colors">Press</button></li>
              <li><button className="text-sm text-gray-400 hover:text-white transition-colors">Blog</button></li>
              <li><button className="text-sm text-gray-400 hover:text-white transition-colors">Sustainability</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">Dar es Salaam, Tanzania</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">+255 222 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">hello@safarini.co.tz</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; 2026 SAFARINI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</button>
              <button className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</button>
              <button className="text-sm text-gray-500 hover:text-white transition-colors">Cookie Policy</button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Zap className="w-4 h-4 text-blue-400" />
              <span>Powered by clean energy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
