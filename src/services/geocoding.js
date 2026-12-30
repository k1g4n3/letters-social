/**
 * Search OpenStreetMap's public Nominatim service when the user submits a query.
 * Keep requests user-initiated and modest; do not use this as autocomplete.
 */
export async function searchLocation(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) throw new Error("Vui lòng nhập địa điểm cần tìm.");

  const params = new URLSearchParams({
    q: cleanQuery,
    format: "jsonv2",
    limit: "1",
    addressdetails: "1",
  });

  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
  if (!response.ok) throw new Error("Không thể tìm địa điểm lúc này. Vui lòng thử lại.");

  const results = await response.json();
  if (!results.length) throw new Error("Không tìm thấy địa điểm phù hợp.");

  const result = results[0];
  return {
    lat: Number(result.lat),
    lng: Number(result.lon),
    label: result.display_name,
  };
}
