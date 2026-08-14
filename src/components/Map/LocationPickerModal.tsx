import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Check, X } from 'lucide-react';

interface LocationPickerModalProps {
  initialLat: number;
  initialLng: number;
  onSelectLocation: (lat: number, lng: number) => void;
  onClose: () => void;
}

const SEMARANG_BOUNDS = L.latLngBounds(
  [-7.1500, 110.2500],
  [-6.8800, 110.5500]
);

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  initialLat,
  initialLng,
  onSelectLocation,
  onClose
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: initialLat || -6.9734,
    lng: initialLng || 110.4145
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [coords.lat, coords.lng],
      zoom: 14,
      minZoom: 12,
      maxZoom: 18,
      maxBounds: SEMARANG_BOUNDS,
      attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    const icon = L.divIcon({
      className: 'custom-picker-marker',
      html: `
        <div class="w-8 h-8 rounded-full bg-kai-orange text-white flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    const marker = L.marker([coords.lat, coords.lng], { icon, draggable: true }).addTo(map);
    markerRef.current = marker;

    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      setCoords({ lat: Number(pos.lat.toFixed(6)), lng: Number(pos.lng.toFixed(6)) });
    });

    map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      setCoords({ lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) });
      marker.setLatLng([lat, lng]);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[2500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col h-[520px]">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-bold text-sm">Pilih Titik Koordinat Rumah Dinas di Wilayah Semarang</h3>
              <p className="text-[11px] text-slate-400">Klik pada peta atau geser pin ke lokasi rumah dinas Daop 4 Semarang</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map View */}
        <div ref={mapContainerRef} className="flex-1 w-full relative" />

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-700">
            <span className="font-bold">Koordinat Terpilih: </span>
            <span className="font-mono bg-white px-2 py-1 rounded-md border border-slate-300">
              {coords.lat}, {coords.lng}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-300"
            >
              Batal
            </button>
            <button
              onClick={() => {
                onSelectLocation(coords.lat, coords.lng);
                onClose();
              }}
              className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 flex items-center gap-1.5 shadow-md shadow-teal-600/30"
            >
              <Check className="w-4 h-4" />
              Gunakan Titik Ini
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
