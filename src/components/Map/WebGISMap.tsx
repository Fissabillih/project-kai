import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import { Locate, Compass } from 'lucide-react';

// Bounding box for Kota Semarang & Daop 4 area
const SEMARANG_BOUNDS = L.latLngBounds(
  [-7.1500, 110.2500], // Southwest (Gunungpati/Mijen)
  [-6.8800, 110.5500]  // Northeast (Laut Jawa/Genuk/Sayung)
);

const SEMARANG_CENTER: [number, number] = [-6.9800, 110.4200];

export const WebGISMap: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  const { 
    assets, 
    selectedAsset, 
    setSelectedAsset, 
    focusedLocation, 
    setFocusedLocation,
    filters 
  } = useApp();

  // Filtered assets exclusively in Semarang
  const filteredAssets = assets.filter((asset) => {
    // Search query
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = asset.namaAset.toLowerCase().includes(q);
      const matchAddr = asset.alamat.toLowerCase().includes(q);
      const matchKec = asset.kecamatan?.toLowerCase().includes(q);
      const matchKode = asset.kodeAset.toLowerCase().includes(q);
      if (!matchName && !matchAddr && !matchKec && !matchKode) return false;
    }

    // Kecamatan / Wilayah Semarang
    if (filters.kecamatan && filters.kecamatan !== 'Semua Wilayah Semarang' && asset.kecamatan !== filters.kecamatan) {
      return false;
    }

    // Tipe
    if (filters.tipeAset !== 'SEMUA' && asset.tipeAset !== filters.tipeAset) {
      return false;
    }

    // Golongan
    if (filters.golongan !== 'SEMUA' && asset.golongan !== filters.golongan) {
      return false;
    }

    // Status
    if (filters.status !== 'SEMUA' && asset.status !== filters.status) {
      return false;
    }

    // Price
    if (asset.estimasiHarga < filters.minHarga || asset.estimasiHarga > filters.maxHarga) {
      return false;
    }

    return true;
  });

  // Initialize Map with Semarang Bounding Box Restriction
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const initialLat = selectedAsset ? selectedAsset.lat : SEMARANG_CENTER[0];
    const initialLng = selectedAsset ? selectedAsset.lng : SEMARANG_CENTER[1];

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLng],
      zoom: 13,
      minZoom: 12,
      maxZoom: 18,
      maxBounds: SEMARANG_BOUNDS,
      maxBoundsViscosity: 0.85, // Restricts panning strictly to Semarang region
      zoomControl: false,
      attributionControl: false
    });

    // Clean, modern CartoDB Positron / Voyager basemap
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Zoom control at top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Attribution at bottom right
    L.control.attribution({
      position: 'bottomright',
      prefix: '<span class="text-[10px] text-slate-500 font-semibold">PT KAI Daop 4 Semarang &copy; OpenStreetMap</span>'
    }).addTo(map);

    const markersGroup = L.layerGroup().addTo(map);
    markersGroupRef.current = markersGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    filteredAssets.forEach((asset) => {
      const isSelected = selectedAsset?.id === asset.id;

      // Pin Color by Status
      let pinColor = '#0D9488'; // Emerald Green: TERSEDIA
      let pulseHtml = '';
      if (asset.status === 'TERISI') {
        pinColor = '#2563EB'; // Blue: TERISI
      } else if (asset.status === 'RENOVASI') {
        pinColor = '#D97706'; // Amber: RENOVASI
      } else if (asset.status === 'SENGKETA') {
        pinColor = '#E11D48'; // Rose Red: SENGKETA
      }

      if (isSelected) {
        pulseHtml = `<div class="pulse-ring" style="background-color: ${pinColor}33; border: 2px solid ${pinColor};"></div>`;
      }

      const customIcon = L.divIcon({
        className: 'custom-kai-marker',
        html: `
          <div class="relative flex items-center justify-center ${isSelected ? 'marker-selected' : ''}">
            ${pulseHtml}
            <div class="marker-pin" style="background-color: ${pinColor};">
              <div class="marker-pin-inner text-white text-[10px] font-bold">
                ${asset.golongan === 'GOL_I' ? 'I' : asset.golongan === 'GOL_II' ? 'II' : asset.golongan === 'GOL_III' ? 'III' : 'GD'}
              </div>
            </div>
            ${isSelected ? `
              <div class="absolute -top-7 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg whitespace-nowrap border border-slate-700">
                ${asset.namaAset.split(' ')[0]}
              </div>
            ` : ''}
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 38]
      });

      const marker = L.marker([asset.lat, asset.lng], { icon: customIcon });

      // Click handler
      marker.on('click', () => {
        setSelectedAsset(asset);
        map.flyTo([asset.lat, asset.lng], 15, { duration: 0.8 });
      });

      markersGroup.addLayer(marker);
    });
  }, [filteredAssets, selectedAsset]);

  // Handle focused location or selected asset change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (focusedLocation) {
      map.flyTo([focusedLocation.lat, focusedLocation.lng], focusedLocation.zoom || 15, {
        duration: 1
      });
      setFocusedLocation(null);
    }
  }, [focusedLocation]);

  // Recenter to Semarang City Center / Current Selected Asset
  const handleRecenter = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (selectedAsset) {
      map.flyTo([selectedAsset.lat, selectedAsset.lng], 15, { duration: 0.8 });
    } else {
      map.flyTo(SEMARANG_CENTER, 13.5, { duration: 0.8 });
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Leaflet Map Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Map Utility Action Tools (Top-Right under zoom) */}
      <div className="absolute top-28 right-6 z-[900] flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={handleRecenter}
          title="Pusatkan Peta ke Wilayah Semarang"
          className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md shadow-glass text-slate-700 hover:text-teal-600 hover:bg-white flex items-center justify-center transition-all hover:scale-105"
        >
          <Locate className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            const map = mapInstanceRef.current;
            if (map && filteredAssets.length > 0) {
              const group = L.featureGroup(
                filteredAssets.map(a => L.marker([a.lat, a.lng]))
              );
              map.fitBounds(group.getBounds().pad(0.15));
            }
          }}
          title="Tampilkan Semua Titik Aset Semarang"
          className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md shadow-glass text-slate-700 hover:text-teal-600 hover:bg-white flex items-center justify-center transition-all hover:scale-105"
        >
          <Compass className="w-4 h-4" />
        </button>
      </div>

      {/* Empty State Banner if no assets match filter */}
      {filteredAssets.length === 0 && (
        <div className="absolute top-36 left-1/2 -translate-x-1/2 z-[900] bg-slate-900/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-xl border border-slate-700 text-xs flex items-center gap-3">
          <span>Tidak ada rumah dinas atau aset di Semarang yang cocok dengan kriteria filter.</span>
        </div>
      )}
    </div>
  );
};
