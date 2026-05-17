import React, { useState, useEffect } from 'react';
import './BusTracker.css';

function BusTracker({ bookingId }) {
  const [busLocation, setBusLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate real-time bus tracking
    const fetchBusLocation = async () => {
      try {
        // In production, this would call your backend API
        // which integrates with GPS tracking systems
        const mockLocation = {
          lat: 19.0760 + Math.random() * 0.1,
          lng: 72.8777 + Math.random() * 0.1,
          speed: Math.floor(Math.random() * 60) + 20,
          lastUpdated: new Date().toLocaleTimeString(),
          status: 'On Time',
          nextStop: 'Pune Station',
          eta: '2 hours 30 minutes'
        };
        
        setBusLocation(mockLocation);
        setLoading(false);
      } catch (err) {
        setError('Unable to fetch bus location');
        setLoading(false);
      }
    };

    fetchBusLocation();
    const interval = setInterval(fetchBusLocation, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [bookingId]);

  if (loading) {
    return <div className="bus-tracker-loading">Loading bus location...</div>;
  }

  if (error) {
    return <div className="bus-tracker-error">{error}</div>;
  }

  return (
    <div className="bus-tracker">
      <h3>🚌 Live Bus Tracking</h3>
      
      <div className="tracker-map">
        <iframe
          title="Bus Location"
          width="100%"
          height="300"
          frameBorder="0"
          src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}&q=${busLocation.lat},${busLocation.lng}&zoom=12`}
          allowFullScreen
        ></iframe>
      </div>

      <div className="tracker-info">
        <div className="info-item">
          <span className="info-label">Status:</span>
          <span className="info-value status-ontime">{busLocation.status}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Speed:</span>
          <span className="info-value">{busLocation.speed} km/h</span>
        </div>
        <div className="info-item">
          <span className="info-label">Next Stop:</span>
          <span className="info-value">{busLocation.nextStop}</span>
        </div>
        <div className="info-item">
          <span className="info-label">ETA:</span>
          <span className="info-value">{busLocation.eta}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Last Updated:</span>
          <span className="info-value">{busLocation.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
}

export default BusTracker;
