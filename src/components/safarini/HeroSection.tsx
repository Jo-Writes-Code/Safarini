import React from 'react';
import { IMAGES } from '@/data/safariniData';
import { Zap, ArrowRight, Shield, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onBookRide: () => void;
  onDelivery: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onBookRide, onDelivery }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2">
              <Zap className="w-4 h-4 text-blue-300" />
              <span className="text-sm text-blue-200 font-medium">Tanzania's First Electric Ride-Hailing Platform</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-white">Ride the</span>
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-blue-200 to-white bg-clip-text text-transparent">
                Future Today
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-200/80 max-w-lg leading-relaxed">
              Clean, affordable, and reliable electric rides across Dar es Salaam. 
              Save up to <span className="text-blue-300 font-semibold">20% compared to Bolt & Uber</span> while 
              protecting our environment.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onBookRide}
                className="group flex items-center gap-3 bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl shadow-blue-900/30 hover:shadow-2xl hover:shadow-blue-900/40 hover:-translate-y-0.5"
              >
                Book a Ride
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onDelivery}
                className="group flex items-center gap-3 bg-blue-600/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg border border-blue-400/30 hover:bg-blue-600/50 transition-all duration-300 hover:-translate-y-0.5"
              >
                Send a Package
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-white">15K+</p>
                <p className="text-sm text-blue-300">Active Riders</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">2K+</p>
                <p className="text-sm text-blue-300">Electric Vehicles</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">12%</p>
                <p className="text-sm text-blue-300">Driver Commission</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">4.9</p>
                <p className="text-sm text-blue-300">Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right Content - Vehicle Showcase */}
          <div className="relative hidden lg:block">
            {/* Main vehicle image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-blue-300/20 rounded-3xl blur-xl"></div>
              <img
                src={IMAGES.electricCar}
                alt="SAFARINI Electric Car"
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">100% Electric</p>
                  <p className="text-xs text-gray-500">Zero Emissions</p>
                </div>
              </div>
              {/* Price badge */}
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white rounded-xl shadow-xl p-4">
                <p className="text-xs text-blue-200">Starting from</p>
                <p className="text-xl font-bold">TZS 1,500</p>
              </div>
            </div>

            {/* Small vehicle thumbnails */}
            <div className="flex gap-3 mt-6">
              <div className="flex-1 relative group cursor-pointer">
                <img
                  src={IMAGES.electricMotorcycle}
                  alt="E-Motorcycle"
                  className="rounded-xl w-full h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-2">
                  <span className="text-white text-xs font-medium">E-Piki Piki</span>
                </div>
              </div>
              <div className="flex-1 relative group cursor-pointer">
                <img
                  src={IMAGES.electricBajaj}
                  alt="E-Bajaj"
                  className="rounded-xl w-full h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-2">
                  <span className="text-white text-xs font-medium">E-Bajaj</span>
                </div>
              </div>
              <div className="flex-1 relative group cursor-pointer">
                <img
                  src={IMAGES.fuelBodas}
                  alt="Boda Boda"
                  className="rounded-xl w-full h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-2">
                  <span className="text-white text-xs font-medium">Boda Boda</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-blue-200 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Verified Drivers</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Electric First</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Real-time Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Insured Rides</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
