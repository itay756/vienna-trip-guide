import React from 'react';
import { MapPin, Heart, Navigation } from 'lucide-react';
import DistanceBadge from './DistanceBadge';

const RestaurantCard = ({ poi, isFav, toggleFav, onShowOnMap, onNavigate, userLocation }) => {
  return (
    <div className="poi-card glass-panel animate-slide-up">
      <div className="poi-header">
        <div>
          <h3 className="poi-title">{poi.name}</h3>
          <div className="poi-meta-row">
            <div className="poi-meta">
              <MapPin size={14} /> {poi.address}
            </div>
            <DistanceBadge poi={poi} userLocation={userLocation} />
          </div>
        </div>
        <button 
          className={`favorite-btn ${isFav ? 'is-fav' : ''}`}
          onClick={() => toggleFav(poi.id)}
          aria-label="הוסף למועדפים"
        >
          <Heart size={22} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p style={{ fontSize: '0.95rem', color: 'var(--text-color)' }}>{poi.description}</p>
      
      <div className="poi-actions">
        <button className="action-btn" onClick={() => onShowOnMap(poi.id)}>
          <MapPin size={16} /> הצג במפה
        </button>
        <button className="action-btn" onClick={() => onNavigate(poi.coords, poi.name)}>
          <Navigation size={16} /> נווט
        </button>
      </div>
    </div>
  );
};

const Restaurants = ({ data, favorites, toggleFav, onShowOnMap, onNavigate, userLocation }) => {
  return (
    <div className="list-view hide-scrollbar animate-fade-in">
      <section>
        <h2 className="section-title" style={{ color: '#d84315' }}>
          🍖 צלעות (Ribs)
        </h2>
        {data.restaurants.ribs.map(poi => (
          <RestaurantCard 
            key={poi.id} 
            poi={poi} 
            isFav={favorites.includes(poi.id)}
            toggleFav={toggleFav}
            onShowOnMap={onShowOnMap}
            onNavigate={onNavigate}
            userLocation={userLocation}
          />
        ))}
      </section>
      
      <section>
        <h2 className="section-title" style={{ color: '#e65100' }}>
          🥩 שניצל (Schnitzel)
        </h2>
        {data.restaurants.schnitzel.map(poi => (
          <RestaurantCard 
            key={poi.id} 
            poi={poi} 
            isFav={favorites.includes(poi.id)}
            toggleFav={toggleFav}
            onShowOnMap={onShowOnMap}
            onNavigate={onNavigate}
            userLocation={userLocation}
          />
        ))}
      </section>
    </div>
  );
};

export default Restaurants;
