import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function getUserLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve(null),
      { timeout: 5000 }
    );
  });
}

export default function LeafletMap({ networks }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markers = useRef([]);
  const [userLocation, setUserLocation] = useState(null);
  const userMarkerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!mapRef.current || mapInstance.current) return;

      const loc = await getUserLocation();
      if (cancelled) return;

      const center = loc || { lat: 37.7749, lng: -122.4194 };
      setUserLocation(center);

      mapInstance.current = L.map(mapRef.current).setView([center.lat, center.lng], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstance.current);

      if (loc) {
        const userIcon = L.divIcon({
          className: '',
          html: `<div style="width:16px;height:16px;background:#3b82f6;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 4px rgba(59,130,246,.3)"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });
        userMarkerRef.current = L.marker([loc.lat, loc.lng], { icon: userIcon })
          .addTo(mapInstance.current)
          .bindPopup('<strong>Your Location</strong>');
      }
    }

    init();

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!mapInstance.current) return;

    markers.current.forEach(m => m.remove());
    markers.current = [];

    const center = userLocation || { lat: 37.7749, lng: -122.4194 };

    if (networks && networks.length > 0) {
      networks.forEach((n, i) => {
        const radius = (100 - Math.abs(n.signal)) / 1000;
        const angle = (i * 360 / networks.length) * (Math.PI / 180);
        const lat = center.lat + radius * Math.cos(angle);
        const lng = center.lng + radius * Math.sin(angle);

        let color = '#22c55e';
        if (n.risk_score >= 70) color = '#ef4444';
        else if (n.risk_score >= 50) color = '#f97316';
        else if (n.risk_score >= 30) color = '#eab308';

        const icon = L.divIcon({
          className: '',
          html: `<div style="background:${color};width:30px;height:30px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;font-weight:bold;color:#fff;font-size:12px">${n.risk_score}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        });

        const marker = L.marker([lat, lng], { icon })
          .addTo(mapInstance.current)
          .bindPopup(`
            <div style="color:#000;min-width:200px">
              <strong>${n.ssid || 'Hidden Network'}</strong><br/>
              <span style="font-size:.85em;color:#666">${n.bssid}</span><br/>
              <hr style="margin:8px 0"/>
              <strong>Risk:</strong> ${n.risk_score} (${n.risk_type})<br/>
              <strong>Signal:</strong> ${n.signal} dBm<br/>
              <strong>Encryption:</strong> ${n.encryption}<br/>
              <div style="margin-top:8px;padding:8px;background:#f0f0f0;border-radius:4px;font-size:.85em">${n.explanation || ''}</div>
            </div>
          `);

        markers.current.push(marker);
      });

      const allMarkers = [...markers.current];
      if (userMarkerRef.current) allMarkers.push(userMarkerRef.current);

      if (allMarkers.length > 1) {
        const group = L.featureGroup(allMarkers);
        mapInstance.current.fitBounds(group.getBounds().pad(0.2));
      } else if (markers.current.length > 0) {
        const group = L.featureGroup(markers.current);
        mapInstance.current.fitBounds(group.getBounds().pad(0.2));
      }
    }
  }, [networks, userLocation]);

  return <div ref={mapRef} className="w-full h-[400px] rounded-lg" />;
}
