import React from 'react';
import { IMAGES } from '@/data/safariniData';
import { Zap, DollarSign, Shield, TrendingUp } from 'lucide-react';

const DriverHero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-16">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-2 mb-6">
              <DollarSign className="w-4 h-4 text-green-300" />
              <span className="text-sm text-green-200 font-medium">Earn More, Keep More</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              Drive with <span className="text-blue-300">SAFARINI</span>
            </h1>
            <p className="text-lg text-blue-200/80 mb-8 leading-relaxed">
              Join Tanzania's electric ride-hailing revolution. Keep 88% of every fare with our 
              industry-low 12% commission. Drive electric, earn more.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <DollarSign className="w-5 h-5 text-green-300 mb-2" />
                <p className="text-2xl font-bold text-white">12%</p>
                <p className="text-xs text-blue-300">Commission Only</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <TrendingUp className="w-5 h-5 text-blue-300 mb-2" />
                <p className="text-2xl font-bold text-white">TZS 50K</p>
                <p className="text-xs text-blue-300">Referral Bonus</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <Shield className="w-5 h-5 text-yellow-300 mb-2" />
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-blue-300">Driver Support</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <Zap className="w-5 h-5 text-blue-300 mb-2" />
                <p className="text-2xl font-bold text-white">Weekly</p>
                <p className="text-xs text-blue-300">M-Pesa Payouts</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-3xl blur-xl"></div>
              <img
                src={IMAGES.electricMotorcycle}
                alt="Drive with SAFARINI"
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4">
                <p className="text-xs text-gray-400">Average weekly earnings</p>
                <p className="text-xl font-bold text-green-600">TZS 285,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverHero;
