import { useState } from 'react'
import './Marketplace.css'

const tuners = [
  {
    id: 1,
    name: 'Tomei Powered',
    specialty: 'Engine Building & Tuning',
    rating: 4.9,
    reviews: 128,
    location: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?q=80&w=200&auto=format&fit=crop',
    tags: ['JDM', 'Turbo', 'ECU']
  },
  {
    id: 2,
    name: 'Apex Garage',
    specialty: 'Suspension & Track Prep',
    rating: 4.7,
    reviews: 85,
    location: 'Los Angeles, USA',
    image: 'https://images.unsplash.com/photo-1517524285303-d6fc683dddf8?q=80&w=200&auto=format&fit=crop',
    tags: ['Track', 'Coilovers', 'Alignment']
  },
  {
    id: 3,
    name: 'EuroTech Performance',
    specialty: 'European ECU Tuning',
    rating: 4.8,
    reviews: 210,
    location: 'Berlin, Germany',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=200&auto=format&fit=crop',
    tags: ['Euro', 'Remap', 'Exhaust']
  },
  {
    id: 4,
    name: 'Carbon Dynamics',
    specialty: 'Aero & Carbon Fabrication',
    rating: 4.6,
    reviews: 54,
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=200&auto=format&fit=crop',
    tags: ['Aero', 'Carbon', 'Widebody']
  }
]

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTuners = tuners.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="page marketplace-page carbon-bg">
      <div className="container">
        
        <div className="marketplace-header section">
          <div className="badge badge-cyan" style={{ marginBottom: 12 }}>Pro Services</div>
          <h1 className="section-title">Tuner <span className="text-cyan">Marketplace</span></h1>
          <p className="section-sub">Find and book the best professional tuners for your build.</p>
          
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search by name, specialty, or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="tuners-grid">
          {filteredTuners.map(tuner => (
            <div key={tuner.id} className="tuner-card card">
              <div className="tuner-header">
                <img src={tuner.image} alt={tuner.name} className="tuner-avatar" />
                <div className="tuner-title-area">
                  <h3 className="tuner-name">{tuner.name}</h3>
                  <p className="tuner-specialty text-cyan">{tuner.specialty}</p>
                </div>
              </div>
              
              <div className="tuner-details">
                <div className="tuner-detail-item">
                  <span className="tuner-icon">📍</span>
                  <span>{tuner.location}</span>
                </div>
                <div className="tuner-detail-item">
                  <span className="tuner-icon">⭐</span>
                  <span>{tuner.rating} ({tuner.reviews} reviews)</span>
                </div>
              </div>

              <div className="tuner-tags">
                {tuner.tags.map(tag => (
                  <span key={tag} className="tuner-tag">{tag}</span>
                ))}
              </div>

              <button className="btn-secondary book-btn">Book a Session</button>
            </div>
          ))}
        </div>

        {filteredTuners.length === 0 && (
          <div className="no-results">
            <p>No tuners found matching your search criteria.</p>
          </div>
        )}

      </div>
    </div>
  )
}
