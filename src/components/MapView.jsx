import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

function MapView({ onLocationChange, focusLocation }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  // const currentLocationMarkerRef = useRef(null);
  const fixedLocationMarkerRef = useRef(null);
  const onLocationChangeRef = useRef(onLocationChange);

  useEffect(() => {
    onLocationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current || !MAPBOX_TOKEN) return undefined;

    mapboxgl.accessToken = MAPBOX_TOKEN;
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [106.7009, 10.7769],
      zoom: 12,
      attributionControl: true,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Permanent red marker for the user-specified community landmark.
    // Mapbox resolves the address to coordinates using the configured public token.
    const fixedAddress = "Thành phố Hồ Chí Minh, Việt Nam";
    const addressUrl = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(fixedAddress)}&country=VN&limit=1&language=vi&access_token=${encodeURIComponent(MAPBOX_TOKEN)}`;
    fetch(addressUrl)
      .then((response) => {
        if (!response.ok) throw new Error("Không thể tìm địa chỉ ghim cố định.");
        return response.json();
      })
      .then((data) => {
        const feature = data.features?.[0];
        const coordinates = feature?.geometry?.coordinates;
        if (!coordinates || !mapRef.current) return;

        const markerElement = document.createElement("div");
        markerElement.className = "fixed-location-marker";
        markerElement.setAttribute("aria-label", "Địa điểm cố định: Thành phố Hồ Chí Minh");
        fixedLocationMarkerRef.current = new mapboxgl.Marker({
          element: markerElement,
          anchor: "bottom",
        })
          .setLngLat(coordinates)
          .setPopup(
            new mapboxgl.Popup({ offset: 22 }).setText(
              "Thành phố Hồ Chí Minh"
            )
          )
          .addTo(map);

        // Keep the specified address as the initial map focus.
        map.flyTo({ center: coordinates, zoom: 15, essential: true });
      })
      .catch((error) => {
        console.warn("Không thể hiển thị ghim địa điểm cố định:", error);
      });

    // Let users retry locating themselves with Mapbox's built-in control.
    // const geolocateControl = new mapboxgl.GeolocateControl({
    //   positionOptions: { enableHighAccuracy: true, timeout: 10000 },
    //   trackUserLocation: false,
    //   showUserLocation: false,
    //   showAccuracyCircle: false,
    // });
    // map.addControl(geolocateControl, "top-right");

    // const showCurrentLocation = (coords) => {
    //   const { latitude, longitude } = coords;
    //   const point = [longitude, latitude];

    //   if (currentLocationMarkerRef.current) {
    //     currentLocationMarkerRef.current.setLngLat(point);
    //   } else {
    //     const markerElement = document.createElement("div");
    //     markerElement.className = "current-location-marker";
    //     markerElement.setAttribute("aria-label", "Vị trí hiện tại của bạn");
    //     currentLocationMarkerRef.current = new mapboxgl.Marker({
    //       element: markerElement,
    //       anchor: "center",
    //     })
    //       .setLngLat(point)
    //       .setPopup(new mapboxgl.Popup({ offset: 14 }).setText("Vị trí hiện tại của bạn"))
    //       .addTo(map);
    //   }

    //   // Keep the predefined red marker in view; users can recenter with the geolocate control.
    // };

    // Request browser permission and add a marker automatically on success.
    // if ("geolocation" in navigator) {
    //   navigator.geolocation.getCurrentPosition(
    //     (position) => showCurrentLocation(position.coords),
    //     () => {
    //       // Location access may be denied; the map remains usable at its default view.
    //     },
    //     { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    //   );

    //   geolocateControl.on("geolocate", (event) => showCurrentLocation(event.coords));
    // }

    map.on("click", (event) => {
      const { lat, lng } = event.lngLat;
      const location = { lat, lng };
      if (markerRef.current) markerRef.current.setLngLat([lng, lat]);
      else {
        const markerElement = document.createElement("div");
        markerElement.className = "community-map-marker";
        markerRef.current = new mapboxgl.Marker({ element: markerElement, anchor: "bottom" })
          .setLngLat([lng, lat])
          .addTo(map);
      }
      onLocationChangeRef.current?.(location);
    });

    mapRef.current = map;

    return () => {
      markerRef.current?.remove();
      markerRef.current = null;
      // currentLocationMarkerRef.current?.remove();
      // currentLocationMarkerRef.current = null;
      fixedLocationMarkerRef.current?.remove();
      fixedLocationMarkerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusLocation) return;

    const point = [focusLocation.lng, focusLocation.lat];
    map.flyTo({ center: point, zoom: Math.max(map.getZoom(), 14), essential: true });

    if (markerRef.current) markerRef.current.setLngLat(point);
    else {
      const markerElement = document.createElement("div");
      markerElement.className = "community-map-marker";
      markerRef.current = new mapboxgl.Marker({ element: markerElement, anchor: "bottom" })
        .setLngLat(point)
        .addTo(map);
    }
  }, [focusLocation]);

  if (!MAPBOX_TOKEN) {
    return (
      <div className="map-token-message" role="alert">
        Chưa cấu hình Mapbox token. Thêm VITE_MAPBOX_ACCESS_TOKEN vào file .env rồi khởi động lại Vite.
      </div>
    );
  }

  return <div className="mapbox-map-canvas" ref={mapContainerRef} aria-label="Bản đồ cộng đồng, nhấn để chọn vị trí" />;
}

export default MapView;
