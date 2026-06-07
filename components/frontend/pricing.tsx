'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const features = [
    'Complete Student Management System',
    'Parent-Teacher Communication Platform',
    'Attendance Tracking System',
    '24/7 Customer Support',
    'Academic & Examination Tools',
    'Basic Financial Management',
    'Real-time Notifications',
    'Regular System Updates',
  ];

  const monthlyPrice = 4;
  const yearlyPrice = Math.round(monthlyPrice * 12 * 0.83); // 17% discount

  const displayPrice = billingPeriod === 'monthly' ? monthlyPrice : Math.round(yearlyPrice / 12);
  const savingsPercentage = 17;

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-3 py-1 bg-blue-100 rounded-full">
            <span className="text-sm font-semibold text-blue-600">💰 Pricing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Transparent, Per-Student Pricing
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance">
            Simple, predictable pricing that grows with your institution. All features included,
            no hidden fees. Special discounts available for large institutions.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 font-semibold rounded-lg transition-all ${
              billingPeriod === 'monthly'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 font-semibold rounded-lg transition-all ${
              billingPeriod === 'yearly'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Annually
            <span className="ml-2 inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">
              Save {savingsPercentage}%
            </span>
          </button>
        </div>

        {/* Pricing Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 max-w-2xl mx-auto">
          <div className="p-8 sm:p-12">
            {/* Plan Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Monthly School License</h2>
              <p className="text-gray-600 mb-6">
                Get complete access to our comprehensive school management system with all features
                included. Perfect for schools of any size with flexible scaling options.
              </p>

              {/* Price Display */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-8">
                <p className="text-gray-600 text-sm font-medium mb-2">Simple per-student pricing</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-gray-900">${displayPrice}</span>
                  <span className="text-gray-600">USD</span>
                  <span className="text-gray-600 ml-1">/student/{billingPeriod === 'monthly' ? 'month' : 'month (billed yearly)'}</span>
                </div>
              </div>

              {/* CTA Button */}
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mb-4 text-lg"
              >
                Start Free Trial
              </Button>
              <p className="text-center text-sm text-gray-600">
                15-day free trial • No credit card required • Volume discounts available
              </p>
            </div>

            {/* Features Section */}
            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-lg font-bold text-blue-600 mb-6">Everything you need included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-600 max-w-2xl mx-auto">
            Need something custom? <a href="#contact" className="text-blue-600 hover:text-blue-700 font-semibold">Contact our sales team</a> for enterprise solutions and bulk discounts.
          </p>
        </div>
      </div>
    </main>
  );
}