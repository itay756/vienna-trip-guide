import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Cloud, Sun, Navigation, Locate } from 'lucide-react';
import { getDistance, formatDistance } from '../hooks/useLocation';

// Custom colored marker icons
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center;"><div style="background-color: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14]
  });
};

// Blue pulsing dot for user location
const userLocationIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="user-location-dot"><div class="user-location-dot-inner"></div></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const day1Icon = createCustomIcon('#c2185b');
const day2Icon = createCustomIcon('#1565c0');
const foodIcon = createCustomIcon('#ff9800');

// Focus map on selected POI
const MapFocus = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 16, { animate: true });
    }
  }, [center, map]);
  return null;
};

// Center on user button
const CenterOnUserBtn = ({ userLocation }) => {
  const map = useMap();
  if (!userLocation) return null;

  const handleClick = () => {
    map.setView([userLocation.lat, userLocation.lng], 16, { animate: true });
  };

  return (
    <button className="center-on-user-btn glass-panel" onClick={handleClick} aria-label="מרכז על המיקום שלי">
      <Locate size={20} />
    </button>
  );
};

// Weather Widget
const WeatherWidget = () => {
  const [weather, setWeather] = useState({ temp: '--', icon: 'sun' });

  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=48.2082&longitude=16.3738&current_weather=true')
      .then(res => res.json())
      .then(data => {
        const temp = Math.round(data.current_weather.temperature);
        const code = data.current_weather.weathercode;
        let icon = 'sun';
        if (code >= 3) icon = 'cloud';
        setWeather({ temp, icon });
      })
      .catch(console.error);
  }, []);

  return (
    <div className="weather-widget glass-panel">
      {weather.icon === 'sun' ? <Sun size={18} color="#f59e0b" /> : <Cloud size={18} color="#60a5fa" />}
      <span>{weather.temp}°C וינה</span>
    </div>
  );
};

// Legend Component
const Legend = () => {
  return (
    <div className="map-legend glass-panel">
      <div className="legend-item">
        <span className="legend-dot" style={{ background: '#c2185b' }}></span>
        <span>יום 1</span>
      </div>
      <div className="legend-item">
        <span className="legend-dot" style={{ background: '#1565c0' }}></span>
        <span>יום 2</span>
      </div>
      <div className="legend-item">
        <span className="legend-dot" style={{ background: '#ff9800' }}></span>
        <span>אוכל</span>
      </div>
    </div>
  );
};

// Truncate description
const shortDesc = (text) => {
  if (!text) return '';
  if (text.length <= 70) return text;
  return text.substring(0, 67) + '…';
};

const Map = ({ data, selectedPoi, onNavigate, userLocation }) => {
  const viennaCenter = [48.2082, 16.3738];

  const allPois = [
    ...data.itinerary[0].pois.map(p => ({ ...p, icon: day1Icon, dayLabel: 'יום 1' })),
    ...data.itinerary[1].pois.map(p => ({ ...p, icon: day2Icon, dayLabel: 'יום 2' })),
    ...data.restaurants.ribs.map(p => ({ ...p, icon: foodIcon, dayLabel: 'מסעדה' })),
    ...data.restaurants.schnitzel.map(p => ({ ...p, icon: foodIcon, dayLabel: 'מסעדה' }))
  ];

  const focusCenter = selectedPoi 
    ? allPois.find(p => p.id === selectedPoi)?.coords 
    : viennaCenter;

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <WeatherWidget />
      <Legend />
      <MapContainer 
        center={focusCenter || viennaCenter} 
        zoom={14} 
        zoomControl={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFocus center={focusCenter} />
        <CenterOnUserBtn userLocation={userLocation} />
        
        {/* User location blue dot + accuracy circle */}
        {userLocation && (
          <>
            <Marker 
              position={[userLocation.lat, userLocation.lng]} 
              icon={userLocationIcon}
              zIndexOffset={1000}
            >
              <Popup>
                <div style={{ textAlign: 'right', direction: 'rtl', fontFamily: 'Heebo, sans-serif' }}>
                  📍 אתה כאן
                </div>
              </Popup>
            </Marker>
            <Circle 
              center={[userLocation.lat, userLocation.lng]}
              radius={userLocation.accuracy}
              pathOptions={{ 
                color: '#4285f4', 
                fillColor: '#4285f4', 
                fillOpacity: 0.1,
                weight: 1
              }}
            />
          </>
        )}

        {allPois.map(poi => {
          const dist = userLocation 
            ? formatDistance(getDistance(userLocation.lat, userLocation.lng, poi.coords[0], poi.coords[1]))
            : null;
          return (
            <Marker 
              key={poi.id} 
              position={poi.coords} 
              icon={poi.icon}
            >
              <Popup maxWidth={260} minWidth={200}>
                <div style={{ textAlign: 'right', direction: 'rtl' }}>
                  <h3 style={{ margin: 0, fontSize: '0.95rem', color: '#c2185b', fontWeight: 800 }}>{poi.name}</h3>
                  <p style={{ margin: '4px 0 6px', fontSize: '0.8rem', color: '#888' }}>
                    <span style={{ fontWeight: 600 }}>{poi.dayLabel}</span> · {poi.address}
                    {dist && <span> · {dist} ממך</span>}
                  </p>
                  <p style={{ margin: '0 0 10px', fontSize: '0.85rem', lineHeight: '1.5' }}>
                    {shortDesc(poi.description)}
                  </p>
                  <button 
                    onClick={() => onNavigate(poi.coords, poi.name)}
                    className="btn" 
                    style={{ padding: '6px 14px', fontSize: '0.8rem', width: '100%', justifyContent: 'center', borderRadius: '8px' }}
                  >
                    <Navigation size={14} /> נווט לכאן
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default Map;
