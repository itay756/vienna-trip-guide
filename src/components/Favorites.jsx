import React from 'react';
import { MapPin, Heart, Navigation } from 'lucide-react';
import DistanceBadge from './DistanceBadge';

const Favorites = ({ data, favorites, toggleFav, onShowOnMap, onNavigate, userLocation }) => {
  const allPois = [
    ...data.itinerary[0].pois,
    ...data.itinerary[1].pois,
    ...data.restaurants.ribs,
    ...data.restaurants.schnitzel
  ];
  
  const favPois = allPois.filter(poi => favorites.includes(poi.id));

  return (
    <div className="list-view hide-scrollbar animate-fade-in">
      <h2 className="section-title">
        <Heart size={24} color="var(--primary)" fill="var(--primary)" /> מועדפים שלי
      </h2>
      
      {favPois.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '2rem', marginBottom: '12px' }}>💛</p>
          <p>עדיין לא שמרת מקומות מועדפים.</p>
          <p>הקש על סמל הלב במקומות כדי לשמור אותם כאן.</p>
        </div>
      ) : (
        favPois.map(poi => (
          <div key={poi.id} className="poi-card glass-panel animate-slide-up">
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
                className="favorite-btn is-fav"
                onClick={() => toggleFav(poi.id)}
              >
                <Heart size={22} fill="currentColor" />
              </button>
            </div>
            
            <div className="poi-actions">
              <button className="action-btn" onClick={() => onShowOnMap(poi.id)}>
                <MapPin size={16} /> הצג במפה
              </button>
              <button className="action-btn" onClick={() => onNavigate(poi.coords, poi.name)}>
                <Navigation size={16} /> נווט
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Favorites;
