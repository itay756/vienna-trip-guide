import { useState, useEffect } from 'react';
import { Map as MapIcon, List as ListIcon, Heart, Lightbulb, UtensilsCrossed } from 'lucide-react';
import Map from './components/Map';
import List from './components/List';
import Favorites from './components/Favorites';
import Tips from './components/Tips';
import Restaurants from './components/Restaurants';
import { useLocation } from './hooks/useLocation';
import data from './data.json';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('vienna-favs');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedPoi, setSelectedPoi] = useState(null);
  const { location: userLocation } = useLocation();

  useEffect(() => {
    localStorage.setItem('vienna-favs', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleShowOnMap = (id) => {
    setSelectedPoi(id);
    setActiveTab('map');
  };

  const handleNavigate = (coords, name) => {
    const [lat, lng] = coords;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(name)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="app-container">
      {/* Sticky Header */}
      <header className="app-header">
        <span className="header-flag">🇦🇹</span>
        <h1 className="header-title">טיול בווינה</h1>
      </header>

      <div className="content-area">
        {activeTab === 'map' && (
          <Map 
            data={data} 
            selectedPoi={selectedPoi}
            onNavigate={handleNavigate}
            userLocation={userLocation}
          />
        )}
        
        {activeTab === 'list' && (
          <List 
            data={data} 
            favorites={favorites} 
            toggleFav={toggleFav} 
            onShowOnMap={handleShowOnMap}
            onNavigate={handleNavigate}
            userLocation={userLocation}
          />
        )}

        {activeTab === 'restaurants' && (
          <Restaurants 
            data={data} 
            favorites={favorites} 
            toggleFav={toggleFav}
            onShowOnMap={handleShowOnMap}
            onNavigate={handleNavigate}
            userLocation={userLocation}
          />
        )}

        {activeTab === 'tips' && (
          <Tips data={data} />
        )}
        
        {activeTab === 'favorites' && (
          <Favorites 
            data={data} 
            favorites={favorites} 
            toggleFav={toggleFav}
            onShowOnMap={handleShowOnMap}
            onNavigate={handleNavigate}
            userLocation={userLocation}
          />
        )}
      </div>

      <nav className="bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          <MapIcon size={22} />
          <span>מפה</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          <ListIcon size={22} />
          <span>מסלול</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'restaurants' ? 'active' : ''}`}
          onClick={() => setActiveTab('restaurants')}
        >
          <UtensilsCrossed size={22} />
          <span>מסעדות</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'tips' ? 'active' : ''}`}
          onClick={() => setActiveTab('tips')}
        >
          <Lightbulb size={22} />
          <span>טיפים</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          <Heart size={22} fill={activeTab === 'favorites' ? 'currentColor' : 'none'} />
          <span>מועדפים</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
