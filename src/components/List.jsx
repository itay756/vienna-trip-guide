import React from 'react';
import { MapPin, Heart, Clock, Navigation } from 'lucide-react';
import DistanceBadge from './DistanceBadge';

const PoiCard = ({ poi, isFav, toggleFav, onShowOnMap, onNavigate, userLocation }) => {
  return (
    <div className="poi-card glass-panel animate-slide-up">
      <div className="poi-header">
        <div>
          <h3 className="poi-title">{poi.name}</h3>
          <div className="poi-meta-row">
            {poi.time && (
              <div className="poi-meta">
                <Clock size={14} /> {poi.time}
              </div>
            )}
            <div className="poi-meta">
              <MapPin size={14} /> {poi.address}
            </div>
            <DistanceBadge poi={poi} userLocation={userLocation} />
          </div>
        </div>
        <button 
          className={`favorite-btn ${isFav ? 'is-fav' : ''}`}
          onClick={() => toggleFav(poi.id)}
          aria-label="Add to favorites"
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

const List = ({ data, favorites, toggleFav, onShowOnMap, onNavigate, userLocation }) => {
  return (
    <div className="list-view hide-scrollbar">
      {data.itinerary.map(day => (
        <section key={day.id}>
          <h2 className="section-title">{day.title}</h2>
          {day.pois.map(poi => (
            <PoiCard 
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
      ))}
    </div>
  );
};

export default List;
