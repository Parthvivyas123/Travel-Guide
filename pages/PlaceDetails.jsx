// src/pages/PlaceDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchPlaceBySlug } from "../services/placesApi";
import "../styles/PlaceDetails.css"; 

function PlaceDetail() {
  const { slug } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Backend se single place ko fetch karna
  useEffect(() => {
    async function loadPlace() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchPlaceBySlug(slug);

        // ✅ Description fallback logic
        const longDescription =
          data.longDescription ||
          data.shortDescription ||
          `Discover ${data.name}, a beautiful destination in ${
            data.state || "this region"
          } known for its landscapes, culture and unique experiences.`;

        setPlace({ ...data, longDescription });
      } catch (err) {
        console.error("Error fetching place:", err);
        setError("Failed to load destination. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadPlace();
    }
  }, [slug]);

  if (loading) {
    return (
      <div style={{ padding: "1.5rem" }}>
        <p>Loading destination...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "1.5rem" }}>
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/">← Back to all destinations</Link>
      </div>
    );
  }

  if (!place) {
    return (
      <div style={{ padding: "1.5rem" }}>
        <p>Destination not found.</p>
        <Link to="/">← Back to all destinations</Link>
      </div>
    );
  }

  return (
    <section className="place-detail">
      <Link to="/" className="place-detail__back">
        ← Back to all destinations
      </Link>

      {/* HERO SECTION */}
      <div className="place-detail__hero">
        {place.heroImage && (
          <img
            src={place.heroImage}
            alt={place.name}
            className="place-detail__hero-image"
          />
        )}

        <div className="place-detail__hero-info">
          <h1 className="place-detail__title">{place.name}</h1>

          {place.state && (
            <p className="place-detail__state">📍 {place.state}</p>
          )}

          {place.climate && (
            <p className="place-detail__climate">
              <strong>Climate:</strong> {place.climate}
            </p>
          )}

          {place.bestTimeToVisit && (
            <p className="place-detail__best-time">
              <strong>Best time to visit:</strong> {place.bestTimeToVisit}
            </p>
          )}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="place-detail__section">
        <h2>About {place.name}</h2>
        <p>{place.longDescription}</p>
      </div>

      {/* HIGHLIGHTS SECTION */}
      {place.highlights?.length > 0 && (
        <div className="place-detail__section">
          <h2>Highlights</h2>
          <ul>
            {place.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default PlaceDetail;
