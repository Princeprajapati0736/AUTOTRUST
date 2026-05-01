import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const tiers = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Perfect for individuals selling their personal car.',
    features: ['2 Active Listings per month', 'Basic text search visibility', 'Standard Email Support', 'Access to Buyer Chat'],
    cta: 'Get Started',
    link: '/register?role=seller'
  },
  {
    name: 'Silver',
    price: '₹299',
    period: '/month',
    description: 'Great for casual flippers and enthusiastic sellers.',
    features: ['10 Active Listings per month', 'Basic Dashboard Analytics', 'Highlighted Search Results', 'Priority Email Support'],
    cta: 'Upgrade to Silver',
    popular: true,
    link: '#'
  },
  {
    name: 'Gold',
    price: '₹799',
    period: '/month',
    description: 'Advanced features for high volume sellers.',
    features: ['Unlimited Listings', 'Featured "Top Pick" Badge', 'Advanced Pricing Insights', '24/7 Telephone Support'],
    cta: 'Go Gold',
    link: '#'
  },
  {
    name: 'Dealer Pro',
    price: '₹2,999',
    period: '/month',
    description: 'The ultimate enterprise solution for dealerships.',
    features: ['Bulk CSV Upload (100+ cars)', 'White-label Dealer Profile', 'Dedicated Account Manager', 'Verified Dealer Trust Badge', 'Lead Integration API'],
    cta: 'Contact Sales',
    link: '#'
  }
];

const Pricing = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary pt-20 pb-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Whether you're selling your personal car or running a massive dealership, we have a plan designed specifically for your needs.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div 
              key={tier.name} 
              className={`bg-white rounded-3xl p-8 flex flex-col shadow-xl transition-transform hover:-translate-y-2 border-2 ${tier.popular ? 'border-accent relative' : 'border-transparent'}`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h2 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h2>
              <p className="text-gray-500 text-sm mb-6 flex-1">{tier.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
                {tier.period && <span className="text-gray-500 font-medium">{tier.period}</span>}
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircleIcon className="w-5 h-5 text-accent shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to={tier.link} 
                className={`w-full py-3.5 rounded-xl font-bold text-center mt-auto transition ${
                  tier.popular ? 'bg-accent text-white hover:bg-accent-dark' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
