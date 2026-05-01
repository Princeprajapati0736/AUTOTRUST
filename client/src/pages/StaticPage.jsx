import React from 'react';
import { useLocation } from 'react-router-dom';

const pagesData = {
  '/about': {
    title: 'About Us',
    content: 'AutoTrust is India\'s leading platform for buying and selling used cars. We provide 140+ quality checks, 7-day return policies, and instant financing.'
  },
  '/careers': {
    title: 'Careers at AutoTrust',
    content: 'Join our fast-growing team. We are currently hiring for Engineering, Sales, and Inspector roles across India. Send your resume to hr@autotrust.in.'
  },
  '/testimonials': {
    title: 'Customer Testimonials',
    content: '"AutoTrust made selling my car so easy! I got the best price without any hassle." - Rahul S.\n\n"The 140-point inspection gave me the confidence to buy my first used car." - Priya M.'
  },
  '/privacy': {
    title: 'Privacy Policy',
    content: 'Your privacy is our priority. We collect data solely to provide you with the best car buying/selling experience. We do not sell your personal data to third parties.'
  },
  '/faq': {
    title: 'Frequently Asked Questions',
    content: 'Q: How long does an inspection take?\nA: Usually 45-60 minutes.\n\nQ: What is the 7-day return policy?\nA: If you are not satisfied with your purchase, you can return the car within 7 days for a full refund (terms apply).'
  },
  '/contact': {
    title: 'Contact Us',
    content: 'Email: support@autotrust.in\nPhone: 1800-123-4567\nAddress: Sector 45, Gurgaon, Haryana.'
  },
  '/terms': {
    title: 'Terms & Conditions',
    content: 'By using AutoTrust, you agree to our terms of service including our vehicle listing policies, inspection liabilities, and payment processing terms.'
  },
  '/finance': {
    title: 'Car Finance (Coming Soon)',
    content: 'We are partnering with leading banks to provide you with zero downpayment options. Leave your email below and we will notify you when we launch.'
  },
  '/challan': {
    title: 'Check Challan',
    content: 'Please enter your vehicle registration number to check pending traffic challans (Feature currently in beta testing).'
  },
  '/corporate': {
    title: 'Corporate Sales',
    content: 'AutoTrust Corporate Sales offers customized fleet solutions for businesses. Whether you are looking to buy a fleet of premium vehicles or dispose of existing corporate assets, we provide transparent valuations, bulk inspection reports, and seamless documentation.\n\nOur Services include:\n- Bulk Vehicle Acquisition\n- Fleet Disposal Services\n- Tax-Efficient Leasing Solutions\n- Dedicated Account Management'
  },
  '/offers': {
    title: 'Exclusive Automotive Offers',
    content: 'Unlock premium savings with AutoTrust\'s seasonal offers. We partner with top manufacturers and financial institutions to bring you unbeatable deals.\n\nCurrent Offers:\n- 0% Processing Fee on Luxury Car Loans\n- Flat ₹50,000 Exchange Bonus on selected SUVs\n- Complimentary 1-Year Comprehensive Warranty on all BMW & Mercedes listings\n- Free 360-degree Ceramic Coating with every Sedan purchase'
  }
};

const StaticPage = () => {
  const { pathname } = useLocation();
  const page = pagesData[pathname] || { title: 'Page Not Found', content: 'The requested page does not exist.' };

  return (
    <main className="bg-surface py-20 min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-extrabold text-primary mb-6">{page.title}</h1>
        <div className="prose prose-blue max-w-none text-gray-600 whitespace-pre-wrap leading-relaxed">
          {page.content}
        </div>
      </div>
    </main>
  );
};

export default StaticPage;
