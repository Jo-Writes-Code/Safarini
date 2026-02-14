import React, { useState, useMemo } from 'react';
import { vehicles, popularLocations, type Vehicle } from '@/data/safariniData';
import { MapPin, Navigation, Clock, Users, Zap, Fuel, ChevronDown, ChevronUp, X, LocateFixed, ArrowRight, Star, Home, Briefcase } from 'lucide-react';
import type { UserProfile } from '@/hooks/useAuth';

interface BookingPanelProps {
  onTrack: (ride: any) => void;
  userProfile?: UserProfile | null;
}

const BookingPanel: React.FC<BookingPanelProps> = ({ onTrack, userProfile }) => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [pickupCoords, setPickupCoords] = useState('');
  const [dropoffCoords, setDropoffCoords] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);
  const [showCoordInput, setShowCoordInput] = useState(false);
  const [coordMode, setCoordMode] = useState<'pickup' | 'dropoff'>('pickup');
  const [filterType, setFilterType] = useState<'all' | 'electric' | 'fuel'>('all');
  const [booked, setBooked] = useState(false);
  const [estimatedDistance, setEstimatedDistance] = useState(0);
  const [showPriceComparison, setShowPriceComparison] = useState(false);

  // Build saved locations from profile
  const savedLocations = useMemo(() => {
    const saved: { name: string; coords: string; icon: 'home' | 'work' }[] = [];
    if (userProfile?.home_location?.name) {
      saved.push({ name: userProfile.home_location.name, coords: userProfile.home_location.coords, icon: 'home' });
    }
    if (userProfile?.work_location?.name) {
      saved.push({ name: userProfile.work_location.name, coords: userProfile.work_location.coords, icon: 'work' });
    }
    return saved;
  }, [userProfile]);

  const filteredVehicles = useMemo(() => {
    if (filterType === 'all') return vehicles;
    return vehicles.filter(v => v.type === filterType);
  }, [filterType]);

  const filteredPickupLocations = useMemo(() => {
    if (!pickup) return popularLocations;
    return popularLocations.filter(l => l.name.toLowerCase().includes(pickup.toLowerCase()));
  }, [pickup]);

  const filteredDropoffLocations = useMemo(() => {
    if (!dropoff) return popularLocations;
    return popularLocations.filter(l => l.name.toLowerCase().includes(dropoff.toLowerCase()));
  }, [dropoff]);

  const calculatePrice = (vehicle: Vehicle) => {
    const dist = estimatedDistance || 5;
    return vehicle.basePrice + (vehicle.pricePerKm * dist);
  };

  const calculateCompetitorPrice = (vehicle: Vehicle, competitor: 'bolt' | 'uber') => {
    const dist = estimatedDistance || 5;
    const base = competitor === 'bolt' ? vehicle.boltPrice : vehicle.uberPrice;
    return base + (vehicle.pricePerKm * 1.2 * dist);
  };

  const handleSelectLocation = (name: string, coords: string, type: 'pickup' | 'dropoff') => {
    if (type === 'pickup') {
      setPickup(name);
      setPickupCoords(coords);
      setShowPickupSuggestions(false);
    } else {
      setDropoff(name);
      setDropoffCoords(coords);
      setShowDropoffSuggestions(false);
    }
    setEstimatedDistance(Math.floor(Math.random() * 15) + 2);
  };

  const handleCoordSubmit = (coords: string) => {
    if (coordMode === 'pickup') {
      setPickupCoords(coords);
      setPickup(`Custom Location (${coords})`);
    } else {
      setDropoffCoords(coords);
      setDropoff(`Custom Location (${coords})`);
    }
    setEstimatedDistance(Math.floor(Math.random() * 15) + 2);
    setShowCoordInput(false);
  };

  const handleBookRide = () => {
    if (!pickup || !dropoff || !selectedVehicle) return;
    setBooked(true);
    setTimeout(() => {
      onTrack({
        pickup,
        dropoff,
        vehicle: selectedVehicle,
        price: calculatePrice(selectedVehicle),
        distance: estimatedDistance || 5,
        driverName: 'Hassan Mwangi',
        driverRating: 4.9,
        driverPlate: 'T 456 DES',
        eta: selectedVehicle.eta,
      });
    }, 2000);
  };

  const handleUseMyLocation = () => {
    setPickup('Current Location (GPS)');
    setPickupCoords('-6.7924, 39.2083');
    setShowPickupSuggestions(false);
    setEstimatedDistance(Math.floor(Math.random() * 10) + 2);
  };

  // Render saved location buttons for the suggestion dropdown
  const renderSavedLocations = (type: 'pickup' | 'dropoff') => {
    if (savedLocations.length === 0) return null;
    return (
      <>
        <div className="px-4 pt-2 pb-1">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Saved Places</p>
        </div>
        {savedLocations.map((loc) => (
          <button
            key={`${loc.icon}-${type}`}
            onClick={() => handleSelectLocation(loc.name, loc.coords, type)}
            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 text-left border-b border-gray-50"
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              loc.icon === 'home' ? 'bg-blue-100' : 'bg-green-100'
            }`}>
              {loc.icon === 'home' ? (
                <Home className="w-3.5 h-3.5 text-blue-600" />
              ) : (
                <Briefcase className="w-3.5 h-3.5 text-green-600" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">{loc.icon === 'home' ? 'Home' : 'Work'}</p>
              <p className="text-xs text-gray-400">{loc.name}</p>
            </div>
          </button>
        ))}
        <div className="border-b border-gray-100" />
      </>
    );
  };

  if (booked) {
    return (
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white" id="booking">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12 border border-blue-100">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Navigation className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Finding your driver...</h2>
            <p className="text-gray-500 mb-6">Connecting you with the nearest {selectedVehicle?.name} driver</p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>{pickup}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>{dropoff}</span>
              </div>
            </div>
            <div className="mt-6 h-2 bg-blue-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: '60%', animation: 'pulse 1.5s ease-in-out infinite' }}></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white" id="booking">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {userProfile?.full_name ? (
              <>Hey {userProfile.full_name.split(' ')[0]}, Book Your <span className="text-blue-600">Electric</span> Ride</>
            ) : (
              <>Book Your <span className="text-blue-600">Electric</span> Ride</>
            )}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Choose your vehicle, set your route, and enjoy affordable electric transportation
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Location Input */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Set Your Route
              </h3>

              {/* Pickup */}
              <div className="relative mb-3">
                <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3 border-2 border-transparent focus-within:border-blue-400 transition-colors">
                  <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
                  <input
                    type="text"
                    placeholder="Pickup location"
                    value={pickup}
                    onChange={(e) => { setPickup(e.target.value); setShowPickupSuggestions(true); }}
                    onFocus={() => setShowPickupSuggestions(true)}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
                  />
                  {pickup && (
                    <button onClick={() => { setPickup(''); setPickupCoords(''); }} className="text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {showPickupSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-72 overflow-y-auto">
                    <button
                      onClick={handleUseMyLocation}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left border-b border-gray-100"
                    >
                      <LocateFixed className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-600">Use my current location</span>
                    </button>
                    {renderSavedLocations('pickup')}
                    <button
                      onClick={() => { setCoordMode('pickup'); setShowCoordInput(true); setShowPickupSuggestions(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left border-b border-gray-100"
                    >
                      <Navigation className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Enter GPS coordinates</span>
                    </button>
                    {filteredPickupLocations.map((loc) => (
                      <button
                        key={loc.name}
                        onClick={() => handleSelectLocation(loc.name, loc.coords, 'pickup')}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left"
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
              </div>

              {/* Vertical line connector */}
              <div className="flex items-center gap-3 pl-1.5 ml-[3px]">
                <div className="w-0.5 h-6 bg-blue-200"></div>
              </div>

              {/* Dropoff */}
              <div className="relative mt-1">
                <div className="flex items-center gap-3 bg-red-50 rounded-xl p-3 border-2 border-transparent focus-within:border-red-400 transition-colors">
                  <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0"></div>
                  <input
                    type="text"
                    placeholder="Dropoff location"
                    value={dropoff}
                    onChange={(e) => { setDropoff(e.target.value); setShowDropoffSuggestions(true); }}
                    onFocus={() => setShowDropoffSuggestions(true)}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
                  />
                  {dropoff && (
                    <button onClick={() => { setDropoff(''); setDropoffCoords(''); }} className="text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {showDropoffSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-blue-100 z-20 max-h-72 overflow-y-auto">
                    {renderSavedLocations('dropoff')}
                    <button
                      onClick={() => { setCoordMode('dropoff'); setShowCoordInput(true); setShowDropoffSuggestions(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left border-b border-gray-100"
                    >
                      <Navigation className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Enter GPS coordinates</span>
                    </button>
                    {filteredDropoffLocations.map((loc) => (
                      <button
                        key={loc.name}
                        onClick={() => handleSelectLocation(loc.name, loc.coords, 'dropoff')}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left"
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
              </div>

              {/* Distance estimate */}
              {estimatedDistance > 0 && pickup && dropoff && (
                <div className="mt-4 p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                  <span className="text-sm text-gray-600">Estimated distance</span>
                  <span className="text-sm font-semibold text-gray-800">{estimatedDistance} km</span>
                </div>
              )}
            </div>

            {/* Coordinate Input Modal */}
            {showCoordInput && (
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-blue-600" />
                  Enter GPS Coordinates
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  For {coordMode === 'pickup' ? 'pickup' : 'dropoff'} location. Format: latitude, longitude
                </p>
                <CoordInput onSubmit={handleCoordSubmit} onCancel={() => setShowCoordInput(false)} />
              </div>
            )}

            {/* Price Comparison */}
            {selectedVehicle && estimatedDistance > 0 && (
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
                <button
                  onClick={() => setShowPriceComparison(!showPriceComparison)}
                  className="w-full flex items-center justify-between"
                >
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Price Comparison
                  </h3>
                  {showPriceComparison ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>
                {showPriceComparison && (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border-2 border-blue-200">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-semibold text-blue-700">SAFARINI</span>
                      </div>
                      <span className="text-lg font-bold text-blue-700">TZS {calculatePrice(selectedVehicle).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-gray-600">Bolt</span>
                      <div className="text-right">
                        <span className="text-sm line-through text-gray-400">TZS {calculateCompetitorPrice(selectedVehicle, 'bolt').toLocaleString()}</span>
                        <p className="text-xs text-green-600 font-medium">Save {Math.round((1 - calculatePrice(selectedVehicle) / calculateCompetitorPrice(selectedVehicle, 'bolt')) * 100)}%</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-gray-600">Uber</span>
                      <div className="text-right">
                        <span className="text-sm line-through text-gray-400">TZS {calculateCompetitorPrice(selectedVehicle, 'uber').toLocaleString()}</span>
                        <p className="text-xs text-green-600 font-medium">Save {Math.round((1 - calculatePrice(selectedVehicle) / calculateCompetitorPrice(selectedVehicle, 'uber')) * 100)}%</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Vehicle Selection */}
          <div className="lg:col-span-2">
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filterType === 'all' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                }`}
              >
                All Vehicles
              </button>
              <button
                onClick={() => setFilterType('electric')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  filterType === 'electric' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                Electric
              </button>
              <button
                onClick={() => setFilterType('fuel')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  filterType === 'fuel' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                }`}
              >
                <Fuel className="w-3.5 h-3.5" />
                Fuel
              </button>
            </div>

            {/* Vehicle Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  selected={selectedVehicle?.id === vehicle.id}
                  onSelect={() => setSelectedVehicle(vehicle)}
                  price={estimatedDistance > 0 ? calculatePrice(vehicle) : null}
                />
              ))}
            </div>

            {/* Book Button */}
            <div className="mt-8">
              <button
                onClick={handleBookRide}
                disabled={!pickup || !dropoff || !selectedVehicle}
                className={`w-full py-4 rounded-xl text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
                  pickup && dropoff && selectedVehicle
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:-translate-y-0.5'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {!pickup ? 'Set pickup location' : !dropoff ? 'Set dropoff location' : !selectedVehicle ? 'Select a vehicle' : (
                  <>
                    Book {selectedVehicle.name} — TZS {calculatePrice(selectedVehicle).toLocaleString()}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Vehicle Card Sub-component
const VehicleCard: React.FC<{
  vehicle: Vehicle;
  selected: boolean;
  onSelect: () => void;
  price: number | null;
}> = ({ vehicle, selected, onSelect, price }) => {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 ${
        selected
          ? 'border-blue-500 shadow-lg shadow-blue-100'
          : 'border-gray-100 hover:border-blue-200'
      }`}
    >
      <div className="relative h-40 overflow-hidden">
        <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            vehicle.type === 'electric' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'
          }`}>
            {vehicle.type === 'electric' ? (
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Electric</span>
            ) : (
              <span className="flex items-center gap-1"><Fuel className="w-3 h-3" /> Fuel</span>
            )}
          </span>
        </div>
        {selected && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-bold text-gray-800">{vehicle.name}</h4>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Clock className="w-3 h-3" />
            {vehicle.eta}
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-3">{vehicle.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Users className="w-3 h-3" />
            <span>{vehicle.capacity} {vehicle.capacity === 1 ? 'rider' : 'riders'}</span>
          </div>
          {price ? (
            <p className="text-lg font-bold text-blue-600">TZS {price.toLocaleString()}</p>
          ) : (
            <p className="text-sm font-semibold text-gray-600">From TZS {vehicle.basePrice.toLocaleString()}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {vehicle.features.slice(0, 3).map((f) => (
            <span key={f} className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">{f}</span>
          ))}
        </div>
      </div>
    </button>
  );
};

// Coordinate Input Sub-component
const CoordInput: React.FC<{ onSubmit: (coords: string) => void; onCancel: () => void }> = ({ onSubmit, onCancel }) => {
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Latitude</label>
          <input
            type="text"
            placeholder="-6.7924"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Longitude</label>
          <input
            type="text"
            placeholder="39.2083"
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-400 focus:outline-none"
          />
        </div>
      </div>
      <p className="text-[10px] text-gray-400">
        Tip: You can find coordinates by long-pressing on Google Maps
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => lat && lng && onSubmit(`${lat}, ${lng}`)}
          disabled={!lat || !lng}
          className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium disabled:bg-gray-200 disabled:text-gray-400 hover:bg-blue-700 transition-colors"
        >
          Confirm Location
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default BookingPanel;
