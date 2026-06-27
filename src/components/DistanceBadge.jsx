import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { getDistance, formatDistance } from '../hooks/useLocation';

const DistanceBadge = ({ poi, userLocation }) => {
  if (!userLocation) return null;
  const dist = getDistance(userLocation.lat, userLocation.lng, poi.coords[0], poi.coords[1]);
  return (
    <span className="distance-badge">
      <Navigation size={12} />
      {formatDistance(dist)}
    </span>
  );
};

export default DistanceBadge;
