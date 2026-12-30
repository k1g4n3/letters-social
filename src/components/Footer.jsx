import { useRef, useState } from "react";
import MapView from "./MapView";
import { searchLocation } from "../services/geocoding";

function Footer() {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");
  const [showMap, setShowMap] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [locationQuery, setLocationQuery] = useState("");
  const [searchingLocation, setSearchingLocation] = useState(false);
  const [mapSearchError, setMapSearchError] = useState("");

  async function handleMapSearch(e) {
    e.preventDefault();
    try {
      setSearchingLocation(true);
      setMapSearchError("");
      const result = await searchLocation(locationQuery);
      setSelectedLocation(result);
    } catch (error) {
      setMapSearchError(error.message);
    } finally {
      setSearchingLocation(false);
    }
  }

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setNotice("Vui lòng nhập góp ý trước khi gửi.");
      return;
    }

    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        <section className="footer-map-column">
          <div className="footer-section-heading">
            <h2>Bản đồ cộng đồng</h2>
            <button
              type="button"
              className="map-toggle-button"
              onClick={() => setShowMap((current) => !current)}
              aria-expanded={showMap}
            >
              {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
            </button>
          </div>

          {showMap && (
            <section className="map-panel">
              <h3>Bản đồ cộng đồng Letters Social Mini</h3>
              <form className="map-search-form" onSubmit={handleMapSearch}>
                <input
                  type="search"
                  value={locationQuery}
                  onChange={event => setLocationQuery(event.target.value)}
                  placeholder="Tìm địa điểm hoặc địa chỉ..."
                  aria-label="Tìm địa điểm trên bản đồ"
                />
                <button type="submit" disabled={searchingLocation || !locationQuery.trim()}>
                  {searchingLocation ? "Đang tìm..." : "Tìm kiếm"}
                </button>
              </form>
              {mapSearchError && <p className="map-search-error" role="alert">{mapSearchError}</p>}
              <MapView onLocationChange={setSelectedLocation} focusLocation={selectedLocation} />
              {selectedLocation ? (
                <p className="map-location-status">
                  {selectedLocation.label ? `Địa điểm: ${selectedLocation.label}` : "Đã chọn vị trí trên bản đồ"}
                  <br />Tọa độ: {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}
                </p>
              ) : (
                <p className="map-location-status">Nhấn vào bản đồ để chọn vị trí.</p>
              )}
            </section>
          )}
        </section>

        <section className="footer-feedback-column">
          <h2>Letters Social Mini</h2>
          <p>© 2026 | Kết nối và chia sẻ cùng cộng đồng.</p>
          <a href="https://github.com/k1g4n3/">GitHub</a>
          <form onSubmit={handleFeedbackSubmit} className="footer-feedback-form">
            <label htmlFor="footer-feedback">Góp ý cho dự án</label>
            <div className="footer-feedback-controls">
              <input
                id="footer-feedback"
                ref={feedbackRef}
                type="text"
                placeholder="Góp ý nhanh cho lớp học..."
              />
              <button type="submit">Gửi góp ý</button>
            </div>
          </form>
          {notice && <p className="footer-notice" role="status">{notice}</p>}
        </section>
      </div>
    </footer>
  );
}

export default Footer;
