import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircleIcon, ClockIcon, UserIcon } from '@heroicons/react/24/solid';

const latestReviews = [
  {
    id: 1,
    title: '2024 Hyundai Creta Facelift First Drive Review',
    excerpt: 'The Hyundai Creta has received a major facelift for 2024. We drive it to find out if it still holds the crown.',
    author: 'Vikrant Singh',
    date: 'Apr 18, 2024',
    image: 'https://tse1.mm.bing.net/th?q=Hyundai+Creta+2024+exterior+driving&w=800&h=600&c=7',
    category: 'First Drive'
  },
  {
    id: 2,
    title: 'Tata Harrier vs Mahindra XUV700: Which is the better SUV?',
    excerpt: 'A comprehensive comparison between two of the most popular mid-size SUVs in the Indian market today.',
    author: 'Venkat Desirazu',
    date: 'Apr 15, 2024',
    image: 'https://tse1.mm.bing.net/th?q=Mahindra+XUV700+vs+Tata+Harrier&w=800&h=600&c=7',
    category: 'Comparison'
  },
  {
    id: 3,
    title: 'Honda Elevate CVT Review: Is it too late to the party?',
    excerpt: 'Honda finally enters the fiercely competitive mid-size SUV segment. Does it have what it takes?',
    author: 'Abhishek Nigam',
    date: 'Apr 12, 2024',
    image: 'https://tse1.mm.bing.net/th?q=Honda+Elevate+exterior&w=800&h=600&c=7',
    category: 'Road Test'
  }
];

const videoReviews = [
  {
    id: 1,
    title: 'Kia Seltos Facelift: Everything you need to know',
    duration: '12:45',
    views: '150K',
    image: 'https://tse1.mm.bing.net/th?q=Kia+Seltos+video+review+thumbnail&w=800&h=600&c=7'
  },
  {
    id: 2,
    title: 'Maruti Suzuki Jimny Off-Road Test!',
    duration: '18:20',
    views: '230K',
    image: 'https://tse1.mm.bing.net/th?q=Maruti+Jimny+offroad&w=800&h=600&c=7'
  },
  {
    id: 3,
    title: 'Toyota Innova Hycross Hybrid Mileage Test',
    duration: '14:10',
    views: '85K',
    image: 'https://tse1.mm.bing.net/th?q=Toyota+Innova+Hycross+hybrid&w=800&h=600&c=7'
  }
];

const ExpertReviews = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Page Header */}
      <div className="bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] border-b border-gray-100 py-10 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-6 bg-accent rounded-full"></div>
            <h1 className="text-3xl font-extrabold text-primary tracking-tight">Expert Car Reviews</h1>
          </div>
          <p className="text-gray-500 max-w-3xl text-lg mt-3">
            Read the latest car reviews, detailed road tests, and in-depth comparisons by our team of auto experts to help you make an informed buying decision.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Latest Reviews Section */}
        <section>
          <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Latest Car Reviews</h2>
            <Link to="#" className="text-accent font-semibold hover:text-primary transition">View all reviews →</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group flex flex-col border border-gray-100">
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                    {review.category}
                  </div>
                  <img 
                    src={review.image} 
                    alt={review.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-primary mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                    <Link to="#">{review.title}</Link>
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                    {review.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs font-medium text-gray-400 mt-auto border-t border-gray-50 pt-4">
                    <div className="flex items-center gap-2">
                      <UserIcon className="w-4 h-4 text-gray-300" />
                      <span>{review.author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <ClockIcon className="w-4 h-4 text-gray-300" />
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Video Reviews Section */}
        <section>
          <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Video Reviews</h2>
            <Link to="#" className="text-accent font-semibold hover:text-primary transition">More videos →</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoReviews.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden aspect-video shadow-sm mb-4">
                  <img 
                    src={video.image} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-75"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-accent/90 transition-all duration-300">
                      <PlayCircleIcon className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  {/* Duration Tag */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-semibold px-2 py-1 rounded-md">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-accent transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{video.views} views</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ExpertReviews;
