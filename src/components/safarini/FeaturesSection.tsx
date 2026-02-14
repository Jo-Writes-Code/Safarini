import React from 'react';
import { IMAGES } from '@/data/safariniData';
import { Zap, Shield, MapPin, DollarSign, Leaf, Clock, Users, Smartphone, Battery, TrendingDown, Globe, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Electric First',
    description: 'Our fleet is predominantly electric — motorcycles, cars, and bajajs that produce zero emissions.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <TrendingDown className="w-6 h-6" />,
    title: '15-20% Cheaper',
    description: 'Enjoy noticeably lower fares than Bolt and Uber. We pass electric savings directly to you.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Safe & Verified',
    description: 'All drivers are background-checked and vehicles undergo regular safety inspections.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Smart Navigation',
    description: 'AI-assisted location finding for hard-to-reach areas. Enter coordinates or use smart search.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: '12% Driver Commission',
    description: 'Drivers keep 88% of every fare — the lowest commission in Tanzania\'s ride-hailing market.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: 'Eco-Friendly',
    description: 'Every ride reduces carbon emissions. Join the green transportation revolution in Tanzania.',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
            Why Choose SAFARINI
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            The Future of <span className="text-blue-600">Transportation</span> in Tanzania
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We're building a cleaner, more affordable, and safer ride-hailing experience for everyone
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Vehicle Showcase */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium mb-4 w-fit">
                Our Fleet
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Electric Vehicles for Every Need
              </h3>
              <p className="text-blue-200 mb-6 leading-relaxed">
                From quick motorcycle rides to comfortable car trips and spacious bajaj rides — 
                all powered by clean electric energy. Plus fuel options where needed.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Battery className="w-5 h-5 text-blue-300 mb-2" />
                  <p className="text-white font-semibold">Long Range</p>
                  <p className="text-xs text-blue-300">100+ km per charge</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Clock className="w-5 h-5 text-blue-300 mb-2" />
                  <p className="text-white font-semibold">Quick Pickup</p>
                  <p className="text-xs text-blue-300">3-5 min average</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Users className="w-5 h-5 text-blue-300 mb-2" />
                  <p className="text-white font-semibold">1-4 Passengers</p>
                  <p className="text-xs text-blue-300">Solo or group rides</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Globe className="w-5 h-5 text-blue-300 mb-2" />
                  <p className="text-white font-semibold">City-Wide</p>
                  <p className="text-xs text-blue-300">All of Dar es Salaam</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-2 p-4 lg:p-6">
                <img src={IMAGES.electricMotorcycle} alt="E-Motorcycle" className="rounded-xl w-full h-40 object-cover" />
                <img src={IMAGES.electricCar} alt="E-Car" className="rounded-xl w-full h-40 object-cover" />
                <img src={IMAGES.electricBajaj} alt="E-Bajaj" className="rounded-xl w-full h-40 object-cover" />
                <img src={IMAGES.fuelBodas} alt="Boda Boda" className="rounded-xl w-full h-40 object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* Driver CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 lg:p-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <HeartHandshake className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Become a SAFARINI Driver</h3>
            <p className="text-gray-600 max-w-xl mx-auto mb-6">
              Earn more with our industry-low 12% commission. Drive electric, earn more, and help build a greener Tanzania.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
                <p className="text-xs text-gray-400">Commission</p>
                <p className="text-lg font-bold text-blue-600">Only 12%</p>
              </div>
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
                <p className="text-xs text-gray-400">Weekly Payout</p>
                <p className="text-lg font-bold text-green-600">Every Friday</p>
              </div>
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
                <p className="text-xs text-gray-400">Referral Bonus</p>
                <p className="text-lg font-bold text-purple-600">TZS 50K</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
