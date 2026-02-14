import React, { useState, useEffect } from 'react';
import { driverStats, recentRides, IMAGES } from '@/data/safariniData';
import { DollarSign, TrendingUp, Clock, Star, MapPin, Navigation, ChevronRight, Power, Zap, Users, ArrowRight, CheckCircle, XCircle, Bell } from 'lucide-react';

interface DriverDashboardProps {
  activeSection: string;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ activeSection }) => {
  const [isOnline, setIsOnline] = useState(true);
  const [showRideRequest, setShowRideRequest] = useState(false);
  const [rideAccepted, setRideAccepted] = useState(false);
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    if (isOnline && !rideAccepted) {
      const timer = setTimeout(() => setShowRideRequest(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, rideAccepted]);

  useEffect(() => {
    if (showRideRequest && countdown > 0) {
      const timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    }
    if (countdown === 0) {
      setShowRideRequest(false);
      setCountdown(15);
    }
  }, [showRideRequest, countdown]);

  const handleAcceptRide = () => {
    setShowRideRequest(false);
    setRideAccepted(true);
    setCountdown(15);
  };

  const handleDeclineRide = () => {
    setShowRideRequest(false);
    setCountdown(15);
  };

  const handleCompleteRide = () => {
    setRideAccepted(false);
  };

  if (activeSection === 'earnings') {
    return <EarningsView />;
  }

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Online Toggle */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Driver Dashboard</h2>
            <p className="text-gray-500">Welcome back, Hassan</p>
          </div>
          <button
            onClick={() => { setIsOnline(!isOnline); setShowRideRequest(false); setRideAccepted(false); }}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              isOnline
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            <Power className="w-5 h-5" />
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<DollarSign className="w-5 h-5" />} label="Today's Earnings" value={`TZS ${driverStats.todayEarnings.toLocaleString()}`} color="blue" />
          <StatCard icon={<Navigation className="w-5 h-5" />} label="Today's Trips" value={driverStats.todayTrips.toString()} color="green" />
          <StatCard icon={<Star className="w-5 h-5" />} label="Rating" value={driverStats.rating.toString()} color="yellow" />
          <StatCard icon={<Clock className="w-5 h-5" />} label="Online Hours" value={`${driverStats.onlineHours}h`} color="purple" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ride Request Popup */}
            {showRideRequest && (
              <div className="bg-white rounded-2xl shadow-xl border-2 border-blue-500 p-6 animate-pulse-once">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-gray-800 text-lg">New Ride Request!</h3>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">{countdown}</span>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-1"></div>
                    <div>
                      <p className="text-xs text-gray-400">Pickup</p>
                      <p className="text-sm font-medium text-gray-700">Mlimani City Mall</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full mt-1"></div>
                    <div>
                      <p className="text-xs text-gray-400">Dropoff</p>
                      <p className="text-sm font-medium text-gray-700">Masaki Peninsula</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Distance</p>
                    <p className="font-semibold text-gray-700">8.2 km</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Estimated Fare</p>
                    <p className="font-bold text-blue-600 text-lg">TZS 6,500</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Your Earning</p>
                    <p className="font-semibold text-green-600">TZS 5,720</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleDeclineRide}
                    className="flex-1 py-3 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-5 h-5" />
                    Decline
                  </button>
                  <button
                    onClick={handleAcceptRide}
                    className="flex-1 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Accept
                  </button>
                </div>
              </div>
            )}

            {/* Active Ride */}
            {rideAccepted && (
              <div className="bg-white rounded-2xl shadow-lg border border-green-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <h3 className="font-bold text-gray-800">Active Ride</h3>
                </div>
                {/* Simulated map */}
                <div className="relative h-48 bg-gradient-to-br from-blue-100 via-blue-50 to-green-50 rounded-xl mb-4 overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }}></div>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
                    <path d="M 40 160 Q 100 120 200 100 T 360 40" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="6 3" />
                  </svg>
                  <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-2 py-1 rounded text-xs">Pickup</div>
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-xs">Dropoff</div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Rider: Amina K.</p>
                    <p className="text-xs text-gray-400">Mlimani City → Masaki</p>
                  </div>
                  <p className="text-lg font-bold text-blue-600">TZS 6,500</p>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100">
                    Navigate
                  </button>
                  <button
                    onClick={handleCompleteRide}
                    className="flex-1 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                  >
                    Complete Ride
                  </button>
                </div>
              </div>
            )}

            {/* Waiting state */}
            {isOnline && !showRideRequest && !rideAccepted && (
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-12 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Navigation className="w-8 h-8 text-blue-600 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Waiting for rides...</h3>
                <p className="text-gray-500">Stay online to receive ride requests in your area</p>
              </div>
            )}

            {!isOnline && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Power className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">You're Offline</h3>
                <p className="text-gray-500">Go online to start accepting rides</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Weekly Summary */}
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Weekly Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Earnings</span>
                  <span className="font-bold text-gray-800">TZS {driverStats.weekEarnings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Trips</span>
                  <span className="font-semibold text-gray-700">{driverStats.weekTrips}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Completion Rate</span>
                  <span className="font-semibold text-green-600">{driverStats.completionRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Acceptance Rate</span>
                  <span className="font-semibold text-blue-600">{driverStats.acceptanceRate}%</span>
                </div>
              </div>
            </div>

            {/* Recent Rides */}
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Recent Rides</h3>
              <div className="space-y-3">
                {recentRides.map((ride) => (
                  <div key={ride.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-gray-700">{ride.from} → {ride.to}</p>
                      <p className="text-xs text-gray-400">{ride.time}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-600">+TZS {ride.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Commission Info */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5" />
                <h3 className="font-semibold">Low Commission</h3>
              </div>
              <p className="text-3xl font-bold mb-1">12%</p>
              <p className="text-sm text-blue-200">SAFARINI commission rate</p>
              <p className="text-xs text-blue-300 mt-2">Competitors charge 20-25%. You keep more of your earnings with SAFARINI.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stat Card
const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string }> = ({ icon, label, value, color }) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${colorMap[color]}`}>
        {icon}
      </div>
      <p className="text-xs text-gray-400 mb-0.5">{label}</p>
      <p className="text-lg font-bold text-gray-800">{value}</p>
    </div>
  );
};

// Earnings View
const EarningsView: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const earnings = [35000, 42000, 38000, 55000, 48000, 62000, 45000];
  const maxEarning = Math.max(...earnings);

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Earnings Overview</h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-5 text-center">
            <p className="text-sm text-gray-400 mb-1">This Week</p>
            <p className="text-2xl font-bold text-gray-800">TZS {driverStats.weekEarnings.toLocaleString()}</p>
            <p className="text-xs text-green-600 mt-1 flex items-center justify-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% vs last week
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-5 text-center">
            <p className="text-sm text-gray-400 mb-1">Total Trips</p>
            <p className="text-2xl font-bold text-gray-800">{driverStats.weekTrips}</p>
            <p className="text-xs text-gray-500 mt-1">{Math.round(driverStats.weekTrips / 7)} avg/day</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-5 text-center">
            <p className="text-sm text-gray-400 mb-1">Commission Saved</p>
            <p className="text-2xl font-bold text-green-600">TZS {Math.round(driverStats.weekEarnings * 0.13).toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">vs 25% competitors</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-8">
          <h3 className="font-semibold text-gray-800 mb-6">Daily Earnings</h3>
          <div className="flex items-end gap-3 h-48">
            {days.map((day, i) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-gray-600">TZS {(earnings[i] / 1000).toFixed(0)}K</span>
                <div
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-700 hover:to-blue-500 cursor-pointer"
                  style={{ height: `${(earnings[i] / maxEarning) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-400">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payout Info */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">Next Payout</h3>
              <p className="text-blue-200">Friday, February 20, 2026</p>
              <p className="text-sm text-blue-300 mt-1">Via M-Pesa • +255 7XX XXX XXX</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-200">Amount</p>
              <p className="text-3xl font-bold">TZS {driverStats.weekEarnings.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverDashboard;
