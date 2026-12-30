import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function MapView({ onLocationChange, focusLocation }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const onLocationChangeRef = useRef(onLocationChange);

  useEffect(() => {
    onLocationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return undefined;

    const map = L.map(mapContainerRef.current, {
      center: [10.7769, 106.7009],
      zoom: 12,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    map.on("click", (event) => {
      const { lat, lng } = event.latlng;

      if (markerRef.current) {
        markerRef.current.setLatLng(event.latlng);
      } else {
        const markerIcon = L.divIcon({
          className: "community-map-marker-wrapper",
          html: '<span class="community-map-marker"></span>',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });

        markerRef.current = L.marker(event.latlng, { icon: markerIcon }).addTo(map);
      }

      onLocationChangeRef.current?.({ lat, lng });
    });

    mapRef.current = map;

    // Ensure Leaflet measures the map correctly after the footer is rendered.
    window.requestAnimationFrame(() => map.invalidateSize());

    return () => {
      markerRef.current?.remove();
      markerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusLocation) return;

    const point = [focusLocation.lat, focusLocation.lng];
    map.flyTo(point, Math.max(map.getZoom(), 14), { duration: 0.8 });
    const markerIcon = L.divIcon({
      className: "community-map-marker-wrapper",
      html: '<span class="community-map-marker"></span>',
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });
    if (markerRef.current) markerRef.current.setLatLng(point);
    else markerRef.current = L.marker(point, { icon: markerIcon }).addTo(map);
  }, [focusLocation]);

  return (
    <div
      className="leaflet-map-canvas"
      ref={mapContainerRef}
      aria-label="Bản đồ cộng đồng, nhấn để chọn vị trí"
    />
  );
}

export default MapView;
