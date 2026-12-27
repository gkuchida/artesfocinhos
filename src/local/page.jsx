import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import './local.css';

export default function LocationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const approxCoords = [-25.412, -49.276];
  const radiusMeters = 1200;

  useEffect(() => {
    if (isOpen && mapRef.current && !mapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        center: approxCoords,
        zoom: 13,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      L.circle(approxCoords, {
        color: '#4169E1',
        fillColor: '#4169E1',
        fillOpacity: 0.25,
        radius: radiusMeters,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      if (!isOpen && mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="location-trigger-btn"
        onClick={() => setIsOpen(true)}
        title="Ver região aproximada"
      >
        <MapPin size={22} />
        <span>Curitiba - Paraná</span>
      </button>

      {isOpen && (
        <div
          className="location-modal-overlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="location-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="location-modal-header">
              <div>
                <h3>Localização aproximada</h3>
                <p>Curitiba - PR (a localização exata é informada no pedido)</p>
              </div>
              <button
                type="button"
                className="location-modal-close"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>

            <div ref={mapRef} className="location-modal-map" />

            <div className="location-modal-footer">
              Atendemos com retirada combinada na região ou envio/entrega.
            </div>
          </div>
        </div>
      )}
    </>
  );
}