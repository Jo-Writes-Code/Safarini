import React, { useState, useEffect } from 'react';
import Header from '@/components/safarini/Header';
import HeroSection from '@/components/safarini/HeroSection';
import FeaturesSection from '@/components/safarini/FeaturesSection';
import BookingPanel from '@/components/safarini/BookingPanel';
import TrackingView from '@/components/safarini/TrackingView';
import DeliveryPanel from '@/components/safarini/DeliveryPanel';
import DriverDashboard from '@/components/safarini/DriverDashboard';
import DriverHero from '@/components/safarini/DriverHero';
import Guidelines from '@/components/safarini/Guidelines';
import OnboardingModal from '@/components/safarini/OnboardingModal';
import Footer from '@/components/safarini/Footer';
import AuthModal from '@/components/safarini/AuthModal';
import { useAuth } from '@/hooks/useAuth';
import { MapPin, Home, Briefcase, CreditCard, Save, Loader2, User, Phone, Mail, ChevronLeft, History } from 'lucide-react';
import { popularLocations } from '@/data/safariniData';

const AppLayout: React.FC = () => {
  const [activeApp, setActiveApp] = useState<'rider' | 'driver'>('rider');
  const [activeSection, setActiveSection] = useState('home');
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [trackingRide, setTrackingRide] = useState<any>(null);

  const auth = useAuth();

  // Show onboarding on first visit
  useEffect(() => {
    const hasVisited = localStorage.getItem('safarini-visited');
    if (!hasVisited) {
      setShowOnboarding(true);
      localStorage.setItem('safarini-visited', 'true');
    }
  }, []);

  // Scroll to top on section change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection, activeApp]);

  const handleBookRide = () => {
    setActiveSection('book');
  };

  const handleDelivery = () => {
    setActiveSection('delivery');
  };

  const handleTrack = (ride: any) => {
    setTrackingRide(ride);
    setActiveSection('tracking');
    // Save ride to history if authenticated
    if (auth.isAuthenticated) {
      auth.addRideToHistory(ride);
    }
  };

  const handleCloseTracking = () => {
    setTrackingRide(null);
    setActiveSection('home');
  };

  const handleOpenGuidelines = () => {
    setShowGuidelines(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header
        activeApp={activeApp}
        setActiveApp={setActiveApp}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenGuidelines={handleOpenGuidelines}
        onOpenAuth={() => setShowAuthModal(true)}
        isAuthenticated={auth.isAuthenticated}
        profile={auth.profile}
        onSignOut={auth.signOut}
      />

      {/* Main Content */}
      <main className="pt-16">
        {/* RIDER APP */}
        {activeApp === 'rider' && (
          <>
            {activeSection === 'home' && (
              <>
                <HeroSection onBookRide={handleBookRide} onDelivery={handleDelivery} />
                <FeaturesSection />
                <BookingPanel onTrack={handleTrack} userProfile={auth.profile} />
              </>
            )}

            {activeSection === 'book' && (
              <BookingPanel onTrack={handleTrack} userProfile={auth.profile} />
            )}

            {activeSection === 'delivery' && (
              <DeliveryPanel />
            )}

            {activeSection === 'tracking' && trackingRide && (
              <TrackingView ride={trackingRide} onClose={handleCloseTracking} />
            )}

            {activeSection === 'profile' && auth.isAuthenticated && (
              <ProfileEditor
                profile={auth.profile}
                updateProfile={auth.updateProfile}
                onBack={() => setActiveSection('home')}
              />
            )}
          </>
        )}

        {/* DRIVER APP */}
        {activeApp === 'driver' && (
          <>
            <DriverHero />
            <DriverDashboard activeSection={activeSection} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
        setActiveApp={setActiveApp}
        onOpenGuidelines={handleOpenGuidelines}
      />

      {/* Modals */}
      <Guidelines
        isOpen={showGuidelines}
        onClose={() => setShowGuidelines(false)}
        defaultTab={activeApp}
      />
      <OnboardingModal
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
      />
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        signUpWithPhone={auth.signUpWithPhone}
        verifyPhoneOtp={auth.verifyPhoneOtp}
        signUpWithEmail={auth.signUpWithEmail}
        signInWithEmail={auth.signInWithEmail}
        loading={auth.loading}
        error={auth.error}
        clearError={auth.clearError}
      />
    </div>
  );
};

// ─── Profile Editor ────────────────────────────────────────────────────────────

interface ProfileEditorProps {
  profile: any;
  updateProfile: (updates: any) => Promise<any>;
  onBack: () => void;
}

const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile, updateProfile, onBack }) => {
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [homeName, setHomeName] = useState(profile?.home_location?.name || '');
  const [homeCoords, setHomeCoords] = useState(profile?.home_location?.coords || '');
  const [workName, setWorkName] = useState(profile?.work_location?.name || '');
  const [workCoords, setWorkCoords] = useState(profile?.work_location?.coords || '');
  const [paymentPref, setPaymentPref] = useState(profile?.payment_preference || 'cash');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showHomeSuggestions, setShowHomeSuggestions] = useState(false);
  const [showWorkSuggestions, setShowWorkSuggestions] = useState(false);

  const filteredHomeLocations = homeName
    ? popularLocations.filter(l => l.name.toLowerCase().includes(homeName.toLowerCase()))
    : popularLocations.slice(0, 6);

  const filteredWorkLocations = workName
    ? popularLocations.filter(l => l.name.toLowerCase().includes(workName.toLowerCase()))
    : popularLocations.slice(0, 6);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await updateProfile({
      full_name: fullName,
      phone,
      email,
      home_location: { name: homeName, coords: homeCoords },
      work_location: { name: workName, coords: workCoords },
      payment_preference: paymentPref,
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white min-h-[80vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-2 hover:bg-white rounded-xl transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
            <p className="text-sm text-gray-500">Manage your account and saved locations</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            Personal Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1.5 block">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1.5 block flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+255 7XX XXX XXX"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1.5 block flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Saved Locations */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Saved Locations
          </h3>
          <div className="space-y-4">
            {/* Home */}
            <div className="relative">
              <label className="text-sm font-medium text-gray-600 mb-1.5 flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-blue-500" /> Home
              </label>
              <input
                type="text"
                value={homeName}
                onChange={(e) => { setHomeName(e.target.value); setShowHomeSuggestions(true); }}
                onFocus={() => setShowHomeSuggestions(true)}
                placeholder="Set your home address"
                className="w-full px-4 py-3 bg-blue-50 rounded-xl border border-blue-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              {showHomeSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-48 overflow-y-auto">
                  {filteredHomeLocations.map((loc) => (
                    <button
                      key={loc.name}
                      onClick={() => { setHomeName(loc.name); setHomeCoords(loc.coords); setShowHomeSuggestions(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 text-left"
                    >
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-700">{loc.name}</p>
                        <p className="text-xs text-gray-400">{loc.coords}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {homeCoords && (
                <p className="text-xs text-gray-400 mt-1">Coordinates: {homeCoords}</p>
              )}
            </div>

            {/* Work */}
            <div className="relative">
              <label className="text-sm font-medium text-gray-600 mb-1.5 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-green-500" /> Work
              </label>
              <input
                type="text"
                value={workName}
                onChange={(e) => { setWorkName(e.target.value); setShowWorkSuggestions(true); }}
                onFocus={() => setShowWorkSuggestions(true)}
                placeholder="Set your work address"
                className="w-full px-4 py-3 bg-green-50 rounded-xl border border-green-200 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
              />
              {showWorkSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-48 overflow-y-auto">
                  {filteredWorkLocations.map((loc) => (
                    <button
                      key={loc.name}
                      onClick={() => { setWorkName(loc.name); setWorkCoords(loc.coords); setShowWorkSuggestions(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 text-left"
                    >
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-700">{loc.name}</p>
                        <p className="text-xs text-gray-400">{loc.coords}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {workCoords && (
                <p className="text-xs text-gray-400 mt-1">Coordinates: {workCoords}</p>
              )}
            </div>
          </div>
        </div>

        {/* Payment Preference */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            Payment Preference
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'cash', label: 'Cash', desc: 'Pay with cash' },
              { id: 'mpesa', label: 'M-Pesa', desc: 'Mobile money' },
              { id: 'card', label: 'Card', desc: 'Debit/Credit' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPaymentPref(opt.id)}
                className={`p-4 rounded-xl border-2 text-center transition-all ${
                  paymentPref === opt.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-200'
                }`}
              >
                <p className="font-semibold text-gray-800 text-sm">{opt.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Ride History Preview */}
        {profile?.ride_history && profile.ride_history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-blue-600" />
              Recent Rides
            </h3>
            <div className="space-y-3">
              {profile.ride_history.slice(-5).reverse().map((ride: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-700">{ride.pickup} → {ride.dropoff}</p>
                    <p className="text-xs text-gray-400">{ride.vehicle?.name} · {new Date(ride.timestamp).toLocaleDateString()}</p>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">TZS {ride.price?.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
        >
          {saving ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>
          ) : saved ? (
            <><Save className="w-5 h-5" /> Profile Saved!</>
          ) : (
            <><Save className="w-5 h-5" /> Save Changes</>
          )}
        </button>
      </div>
    </section>
  );
};

export default AppLayout;
