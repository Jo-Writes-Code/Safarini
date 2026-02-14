import React, { useState, useEffect } from 'react';
import { MapPin, Phone, MessageSquare, Shield, Star, Navigation, Clock, X, ChevronRight } from 'lucide-react';

interface RideInfo {
  pickup: string;
  dropoff: string;
  vehicle: any;
  price: number;
  distance: number;
  driverName: string;
  driverRating: number;
  driverPlate: string;
  eta: string;
}

interface TrackingViewProps {
  ride: RideInfo;
  onClose: () => void;
}

const TrackingView: React.FC<TrackingViewProps> = ({ ride, onClose }) => {
  const [status, setStatus] = useState<'finding' | 'arriving' | 'enroute' | 'completed'>('finding');
  const [etaMinutes, setEtaMinutes] = useState(5);
  const [driverPosition, setDriverPosition] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: string; text: string; time: string }[]>([
    { from: 'driver', text: 'Habari! I\'m on my way to pick you up.', time: '14:42' },
  ]);

  useEffect(() => {
    const timer1 = setTimeout(() => setStatus('arriving'), 3000);
    const timer2 = setTimeout(() => {
      setStatus('enroute');
      setEtaMinutes(12);
    }, 8000);
    const timer3 = setTimeout(() => setStatus('completed'), 20000);
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  useEffect(() => {
    if (status === 'arriving' || status === 'enroute') {
      const interval = setInterval(() => {
        setDriverPosition(prev => Math.min(prev + 2, 100));
        setEtaMinutes(prev => Math.max(prev - 1, 0));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    setChatMessages(prev => [...prev, { from: 'rider', text: chatMessage, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) }]);
    setChatMessage('');
    setTimeout(() => {
      setChatMessages(prev => [...prev, { from: 'driver', text: 'Sawa, nakuja!', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) }]);
    }, 2000);
  };

  const statusConfig = {
    finding: { label: 'Finding your driver...', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    arriving: { label: 'Driver is arriving', color: 'text-blue-600', bg: 'bg-blue-50' },
    enroute: { label: 'On the way to destination', color: 'text-green-600', bg: 'bg-green-50' },
    completed: { label: 'Ride completed!', color: 'text-green-600', bg: 'bg-green-50' },
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white min-h-[80vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
              {/* Simulated Map */}
              <div className="relative h-[400px] bg-gradient-to-br from-blue-100 via-blue-50 to-green-50">
                {/* Map grid lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}></div>

                {/* Road paths */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                  <path d="M 50 350 Q 100 300 150 280 T 250 200 T 350 80" fill="none" stroke="#93c5fd" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 50 350 Q 100 300 150 280 T 250 200 T 350 80" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round" />
                </svg>

                {/* Pickup marker */}
                <div className="absolute bottom-12 left-8 flex flex-col items-center animate-bounce" style={{ animationDuration: '2s' }}>
                  <div className="bg-blue-600 text-white px-2 py-1 rounded-lg text-xs font-medium mb-1 whitespace-nowrap shadow-lg">
                    Pickup
                  </div>
                  <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
                </div>

                {/* Dropoff marker */}
                <div className="absolute top-12 right-8 flex flex-col items-center">
                  <div className="bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-medium mb-1 whitespace-nowrap shadow-lg">
                    Dropoff
                  </div>
                  <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
                </div>

                {/* Driver marker (animated) */}
                {(status === 'arriving' || status === 'enroute') && (
                  <div
                    className="absolute transition-all duration-1000 ease-linear"
                    style={{
                      bottom: `${12 + (driverPosition * 2.8)}px`,
                      left: `${8 + (driverPosition * 2.8)}px`,
                    }}
                  >
                    <div className="relative">
                      <div className="absolute -inset-3 bg-blue-400/30 rounded-full animate-ping"></div>
                      <div className="w-8 h-8 bg-blue-700 rounded-full border-3 border-white shadow-xl flex items-center justify-center">
                        <Navigation className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Map labels */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                  <p className="text-xs font-semibold text-gray-700">Dar es Salaam</p>
                  <p className="text-[10px] text-gray-400">Live tracking</p>
                </div>
              </div>

              {/* Status Bar */}
              <div className={`px-6 py-4 ${statusConfig[status].bg}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${status === 'completed' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`}></div>
                    <span className={`font-semibold ${statusConfig[status].color}`}>{statusConfig[status].label}</span>
                  </div>
                  {status !== 'completed' && status !== 'finding' && (
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{etaMinutes} min</span>
                    </div>
                  )}
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1.5 bg-white/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${status === 'finding' ? 15 : status === 'arriving' ? 35 : status === 'enroute' ? 35 + driverPosition * 0.55 : 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Driver Info */}
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">Your Driver</h3>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {ride.driverName.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{ride.driverName}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm text-gray-600">{ride.driverRating}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">{ride.driverPlate}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowChat(!showChat)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Message
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-50 text-green-600 rounded-xl text-sm font-medium hover:bg-green-100 transition-colors">
                  <Phone className="w-4 h-4" />
                  Call
                </button>
              </div>
            </div>

            {/* Chat */}
            {showChat && (
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5">
                <h3 className="font-semibold text-gray-800 mb-3">Chat</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto mb-3">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.from === 'rider' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                        msg.from === 'rider' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                      }`}>
                        <p>{msg.text}</p>
                        <p className={`text-[10px] mt-0.5 ${msg.from === 'rider' ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 px-3 py-2 bg-gray-50 rounded-xl text-sm border border-gray-200 focus:border-blue-400 focus:outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {/* Ride Details */}
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Ride Details</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-400">Pickup</p>
                    <p className="text-sm text-gray-700 font-medium">{ride.pickup}</p>
                  </div>
                </div>
                <div className="ml-1.5 w-0.5 h-4 bg-blue-200"></div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-400">Dropoff</p>
                    <p className="text-sm text-gray-700 font-medium">{ride.dropoff}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Vehicle</span>
                  <span className="font-medium text-gray-700">{ride.vehicle.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Distance</span>
                  <span className="font-medium text-gray-700">{ride.distance} km</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Payment</span>
                  <span className="font-medium text-gray-700">Cash / M-Pesa</span>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-gray-100">
                  <span className="font-semibold text-gray-800">Total</span>
                  <span className="font-bold text-blue-600">TZS {ride.price.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Safety */}
            <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-3">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-800">Share your trip</p>
                <p className="text-xs text-blue-600">Let someone know your live location</p>
              </div>
              <ChevronRight className="w-5 h-5 text-blue-400 ml-auto" />
            </div>

            {/* Complete / Cancel */}
            {status === 'completed' ? (
              <button
                onClick={onClose}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                Rate & Complete
              </button>
            ) : (
              <button
                onClick={onClose}
                className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
              >
                Cancel Ride
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrackingView;
