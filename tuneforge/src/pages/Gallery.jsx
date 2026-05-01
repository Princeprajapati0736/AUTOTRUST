import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Gallery.css'

const galleryData = [
  {
    id: 1,
    title: 'Midnight Run R35',
    author: 'TokyoDrifter',
    car: 'Nissan GT-R R35',
    hp: 850,
    likes: 1240,
    image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=800&auto=format&fit=crop',
    tags: ['Widebody', 'Twin Turbo', 'Street'],
    featured: true
  },
  {
    id: 2,
    title: 'Track Weapon GT3',
    author: 'ApexHunter',
    car: 'Porsche 911 GT3 RS',
    hp: 520,
    likes: 892,
    image: 'https://images.unsplash.com/photo-1503376713204-7bc283307616?q=80&w=800&auto=format&fit=crop',
    tags: ['Track', 'Aero', 'NA']
  },
  {
    id: 3,
    title: 'Neon Drift Missile',
    author: 'SlideMaster',
    car: 'Nissan Silvia S15',
    hp: 600,
    likes: 1530,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop',
    tags: ['Drift', 'JDM', 'Turbo']
  },
  {
    id: 4,
    title: 'V10 Screamer',
    author: 'EuroTuner',
    car: 'Audi R8 V10 Plus',
    hp: 750,
    likes: 1120,
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=800&auto=format&fit=crop',
    tags: ['Supercar', 'Exhaust', 'AWD']
  },
  {
    id: 5,
    title: 'Carbon Fiber Beast',
    author: 'Lightweight',
    car: 'McLaren 720S',
    hp: 800,
    likes: 950,
    image: 'https://images.unsplash.com/photo-1621245842813-f4c5409a8fba?q=80&w=800&auto=format&fit=crop',
    tags: ['Exotic', 'Carbon', 'Twin Turbo']
  },
  {
    id: 6,
    title: 'Rally Bred',
    author: 'GravelKing',
    car: 'Subaru WRX STI',
    hp: 450,
    likes: 780,
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=800&auto=format&fit=crop',
    tags: ['Rally', 'AWD', 'Boxer']
  }
]

const filters = ['All', 'JDM', 'Euro', 'Track', 'Street', 'Drift']

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const featuredBuild = galleryData.find(b => b.featured)

  return (
    <div className="page gallery-page carbon-bg">
      <div className="container">
        
        {/* Header & Featured */}
        <div className="gallery-header section">
          <div className="badge" style={{ marginBottom: 12 }}>Community Showcase</div>
          <h1 className="section-title">Global <span className="text-orange">Gallery</span></h1>
          <p className="section-sub">Explore the top builds from the TuneForge community.</p>

          {featuredBuild && (
            <div className="featured-build card">
              <div className="featured-badge">Build of the Week</div>
              <div className="featured-image-wrap">
                <img src={featuredBuild.image} alt={featuredBuild.title} className="featured-image" />
                <div className="featured-overlay">
                  <div className="featured-info">
                    <h2 className="featured-title">{featuredBuild.title}</h2>
                    <p className="featured-author">by <strong>{featuredBuild.author}</strong></p>
                  </div>
                  <div className="featured-stats">
                    <div className="stat-badge"><span className="text-orange">{featuredBuild.hp}</span> HP</div>
                    <div className="stat-badge"><span className="text-cyan">❤️</span> {featuredBuild.likes}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="gallery-filters">
          {filters.map(f => (
            <button 
              key={f} 
              className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="gallery-grid">
          {galleryData.map(build => (
            <div key={build.id} className="build-card card">
              <div className="build-image-wrap">
                <img src={build.image} alt={build.title} className="build-image" />
                <div className="build-likes">❤️ {build.likes}</div>
              </div>
              <div className="build-content">
                <h3 className="build-title">{build.title}</h3>
                <p className="build-car">{build.car}</p>
                <div className="build-meta">
                  <span className="build-author">by {build.author}</span>
                  <span className="build-hp text-orange">{build.hp} HP</span>
                </div>
                <div className="build-tags">
                  {build.tags.map(tag => (
                    <span key={tag} className="build-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
