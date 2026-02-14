import React, { useState, useRef, useEffect } from 'react';
import { IMAGES } from '@/data/safariniData';
import { Menu, X, User, Bell, Globe, LogOut, Settings, MapPin, ChevronDown } from 'lucide-react';
import type { UserProfile } from '@/hooks/useAuth';

interface HeaderProps {
  activeApp: 'rider' | 'driver';
  setActiveApp: (app: 'rider' | 'driver') => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenGuidelines: () => void;
  onOpenAuth: () => void;
  isAuthenticated: boolean;
  profile: UserProfile | null;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({
  activeApp,
  setActiveApp,
  activeSection,
  setActiveSection,
  onOpenGuidelines,
  onOpenAuth,
  isAuthenticated,
  profile,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const riderLinks = [
    { id: 'home', label: 'Home' },
    { id: 'book', label: 'Book a Ride' },
    { id: 'delivery', label: 'Delivery' },
    { id: 'guidelines', label: 'Guidelines' },
  ];

  const driverLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'earnings', label: 'Earnings' },
    { id: 'guidelines', label: 'Guidelines' },
  ];

  const links = activeApp === 'rider' ? riderLinks : driverLinks;

  const handleNavClick = (id: string) => {
    if (id === 'guidelines') {
      onOpenGuidelines();
    } else {
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  const displayName = profile?.full_name || profile?.phone || profile?.email?.split('@')[0] || 'User';
  const initials = displayName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSection('home')}>
            <img src={IMAGES.logo} alt="SAFARINI" className="h-10 w-10 object-contain" />
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent tracking-tight">
                SAFARINI
              </h1>
              <p className="text-[10px] text-blue-400 -mt-1 tracking-widest uppercase">Electric Mobility</p>
            </div>
          </div>

          {/* App Switcher */}
          <div className="hidden md:flex items-center bg-blue-50 rounded-full p-1">
            <button
              onClick={() => { setActiveApp('rider'); setActiveSection('home'); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeApp === 'rider'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-blue-600 hover:bg-blue-100'
              }`}
            >
              Rider App
            </button>
            <button
              onClick={() => { setActiveApp('driver'); setActiveSection('dashboard'); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeApp === 'driver'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-blue-600 hover:bg-blue-100'
              }`}
            >
              Driver App
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <Globe className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-xl border border-blue-100 p-4 z-50">
                  <h3 className="font-semibold text-gray-800 mb-3">Notifications</h3>
                  <div className="space-y-3">
                    {isAuthenticated && (
                      <div className="p-2 bg-green-50 rounded-lg">
                        <p className="text-sm text-gray-700">Welcome back, {displayName}! Ready to ride?</p>
                        <p className="text-xs text-gray-400 mt-1">Just now</p>
                      </div>
                    )}
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-700">Enjoy 20% off your first ride with code KARIBU20.</p>
                      <p className="text-xs text-gray-400 mt-1">Today</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">New electric bajajs now available in Kariakoo area!</p>
                      <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Auth Button / Profile */}
            {isAuthenticated ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {initials}
                  </div>
                  <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate hidden lg:block">
                    {displayName}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 top-12 w-64 bg-white rounded-xl shadow-xl border border-blue-100 overflow-hidden z-50">
                    {/* Profile Header */}
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-800 truncate">{displayName}</p>
                          <p className="text-xs text-gray-500 truncate">
                            {profile?.phone || profile?.email || ''}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Saved Locations Preview */}
                    {(profile?.home_location?.name || profile?.work_location?.name) && (
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-2">Saved Places</p>
                        {profile?.home_location?.name && (
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <MapPin className="w-3.5 h-3.5 text-blue-500" />
                            <span className="truncate">{profile.home_location.name}</span>
                          </div>
                        )}
                        {profile?.work_location?.name && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-3.5 h-3.5 text-green-500" />
                            <span className="truncate">{profile.work_location.name}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Payment Preference */}
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Payment</p>
                      <p className="text-sm text-gray-700 capitalize">
                        {profile?.payment_preference === 'mpesa' ? 'M-Pesa' : profile?.payment_preference || 'Cash'}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="p-2">
                      <button
                        onClick={() => { setShowProfileMenu(false); setActiveSection('profile'); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                      >
                        <Settings className="w-4 h-4 text-gray-400" />
                        Edit Profile
                      </button>
                      <button
                        onClick={() => { setShowProfileMenu(false); onSignOut(); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 text-sm text-red-600 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <User className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-blue-50"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-blue-100 shadow-lg">
          <div className="px-4 py-3">
            {/* Authenticated User Info */}
            {isAuthenticated && profile && (
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{displayName}</p>
                  <p className="text-xs text-gray-500 truncate">{profile.phone || profile.email}</p>
                </div>
              </div>
            )}

            {/* Mobile App Switcher */}
            <div className="flex bg-blue-50 rounded-full p-1 mb-4">
              <button
                onClick={() => { setActiveApp('rider'); setActiveSection('home'); }}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeApp === 'rider' ? 'bg-blue-600 text-white' : 'text-blue-600'
                }`}
              >
                Rider App
              </button>
              <button
                onClick={() => { setActiveApp('driver'); setActiveSection('dashboard'); }}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeApp === 'driver' ? 'bg-blue-600 text-white' : 'text-blue-600'
                }`}
              >
                Driver App
              </button>
            </div>

            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:bg-blue-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            {isAuthenticated ? (
              <button
                onClick={() => { setMobileMenuOpen(false); onSignOut(); }}
                className="w-full mt-3 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm font-medium"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                className="w-full mt-3 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-medium"
              >
                <User className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
