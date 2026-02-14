import React, { useState, useMemo } from 'react';
import { deliveryOptions, popularLocations } from '@/data/safariniData';
import { Package, Utensils, Box, Truck, MapPin, X, Camera, ArrowRight, Clock, Scale, ChevronRight } from 'lucide-react';


const iconMap: Record<string, React.FC<any>> = {
  utensils: Utensils,
  package: Package,
  box: Box,
  truck: Truck,
};

const DeliveryPanel: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [description, setDescription] = useState('');
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);
  const [step, setStep] = useState<'select' | 'details' | 'confirm' | 'tracking'>('select');
  const [estimatedDistance, setEstimatedDistance] = useState(0);

  const selectedDelivery = deliveryOptions.find(o => o.id === selectedOption);

  const filteredPickup = useMemo(() => {
    if (!pickup) return popularLocations.slice(0, 6);
    return popularLocations.filter(l => l.name.toLowerCase().includes(pickup.toLowerCase()));
  }, [pickup]);

  const filteredDropoff = useMemo(() => {
    if (!dropoff) return popularLocations.slice(0, 6);
    return popularLocations.filter(l => l.name.toLowerCase().includes(dropoff.toLowerCase()));
  }, [dropoff]);

  const calculatePrice = () => {
    if (!selectedDelivery) return 0;
    const dist = estimatedDistance || 5;
    return selectedDelivery.basePrice + (selectedDelivery.pricePerKm * dist);
  };

  const handleSelectLocation = (name: string, type: 'pickup' | 'dropoff') => {
    if (type === 'pickup') {
      setPickup(name);
      setShowPickupSuggestions(false);
    } else {
      setDropoff(name);
      setShowDropoffSuggestions(false);
    }
    setEstimatedDistance(Math.floor(Math.random() * 12) + 2);
  };

  const handleConfirm = () => {
    setStep('tracking');
  };

  if (step === 'tracking') {
    return (
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-blue-600 animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Delivery Confirmed!</h2>
            <p className="text-gray-500 mb-6">A rider is being assigned to pick up your {selectedDelivery?.name.toLowerCase()}</p>
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">From</span>
                <span className="font-medium text-gray-700">{pickup}</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">To</span>
                <span className="font-medium text-gray-700">{dropoff}</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">ETA</span>
                <span className="font-medium text-gray-700">{selectedDelivery?.eta}</span>
              </div>
              <div className="flex items-center justify-between text-base pt-2 border-t border-blue-200">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-bold text-blue-600">TZS {calculatePrice().toLocaleString()}</span>
              </div>
            </div>
            <div className="h-2 bg-blue-100 rounded-full overflow-hidden mb-6">
              <div className="h-full bg-blue-600 rounded-full animate-pulse" style={{ width: '40%' }}></div>
            </div>
            <button
              onClick={() => { setStep('select'); setSelectedOption(null); setPickup(''); setDropoff(''); setDescription(''); }}
              className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            <span className="text-blue-600">Delivery</span> Services
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Send food, packages, and more across Dar es Salaam with our eco-friendly electric fleet
          </p>
        </div>

        {step === 'select' && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {deliveryOptions.map((option) => {
                const Icon = iconMap[option.icon] || Package;
                return (
                  <button
                    key={option.id}
                    onClick={() => { setSelectedOption(option.id); setStep('details'); }}
                    className={`bg-white rounded-2xl border-2 p-6 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      selectedOption === option.id ? 'border-blue-500 shadow-lg' : 'border-gray-100 hover:border-blue-200'
                    }`}
                  >
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-1">{option.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{option.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {option.eta}
                      </div>
                      <div className="flex items-center gap-1">
                        <Scale className="w-3 h-3" />

                        Max {option.maxWeight}
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-blue-600">From TZS {option.basePrice.toLocaleString()}</p>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 'details' && selectedDelivery && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 mb-4">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setStep('select')} className="p-2 hover:bg-gray-100 rounded-lg">
                  <ArrowRight className="w-5 h-5 text-gray-400 rotate-180" />
                </button>
                <h3 className="font-bold text-gray-800 text-lg">{selectedDelivery.name}</h3>
              </div>

              {/* Pickup */}
              <div className="relative mb-4">
                <label className="text-sm font-medium text-gray-600 mb-1.5 block">Pickup Location</label>
                <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3 border-2 border-transparent focus-within:border-blue-400">
                  <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
                  <input
                    type="text"
                    placeholder="Where to pick up from?"
                    value={pickup}
                    onChange={(e) => { setPickup(e.target.value); setShowPickupSuggestions(true); }}
                    onFocus={() => setShowPickupSuggestions(true)}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
                  />
                  {pickup && <button onClick={() => setPickup('')}><X className="w-4 h-4 text-gray-400" /></button>}
                </div>
                {showPickupSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-48 overflow-y-auto">
                    {filteredPickup.map((loc) => (
                      <button key={loc.name} onClick={() => handleSelectLocation(loc.name, 'pickup')} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{loc.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dropoff */}
              <div className="relative mb-4">
                <label className="text-sm font-medium text-gray-600 mb-1.5 block">Delivery Location</label>
                <div className="flex items-center gap-3 bg-red-50 rounded-xl p-3 border-2 border-transparent focus-within:border-red-400">
                  <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0"></div>
                  <input
                    type="text"
                    placeholder="Where to deliver?"
                    value={dropoff}
                    onChange={(e) => { setDropoff(e.target.value); setShowDropoffSuggestions(true); }}
                    onFocus={() => setShowDropoffSuggestions(true)}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
                  />
                  {dropoff && <button onClick={() => setDropoff('')}><X className="w-4 h-4 text-gray-400" /></button>}
                </div>
                {showDropoffSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-48 overflow-y-auto">
                    {filteredDropoff.map((loc) => (
                      <button key={loc.name} onClick={() => handleSelectLocation(loc.name, 'dropoff')} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{loc.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-600 mb-1.5 block">Package Description</label>
                <textarea
                  placeholder="Describe what you're sending..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:border-blue-400 focus:outline-none resize-none"
                />
              </div>

              {/* Photo Upload */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-600 mb-1.5 block">Photo (optional)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-300 transition-colors cursor-pointer">
                  <Camera className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Tap to add a photo of your package</p>
                </div>
              </div>

              {/* Price Summary */}
              {pickup && dropoff && (
                <div className="bg-blue-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-500">Distance</span>
                    <span className="font-medium text-gray-700">{estimatedDistance || 5} km</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-500">Delivery ETA</span>
                    <span className="font-medium text-gray-700">{selectedDelivery.eta}</span>
                  </div>
                  <div className="flex items-center justify-between text-base pt-2 border-t border-blue-200">
                    <span className="font-semibold text-gray-800">Total</span>
                    <span className="font-bold text-blue-600">TZS {calculatePrice().toLocaleString()}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleConfirm}
                disabled={!pickup || !dropoff}
                className={`w-full py-4 rounded-xl text-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  pickup && dropoff
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirm Delivery
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DeliveryPanel;
