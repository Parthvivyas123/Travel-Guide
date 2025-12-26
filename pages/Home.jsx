// src/pages/Home.jsx
import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchPlaces } from "../services/placesApi";
import "../styles/Home.css";

const adviceItems = [
  {
    title: "What to Wear",
    subtitle: "Climate-appropriate clothing",
    icon: "👗",
    slug: "what-to-wear",
  },
  {
    title: "Skincare Tips",
    subtitle: "Protect your skin locally",
    icon: "🧴",
    slug: "skincare-tips",
  },
  {
    title: "Local Food",
    subtitle: "Must-try dishes & drinks",
    icon: "🍜",
    slug: "local-food",
  },
  {
    title: "Health & Safety",
    subtitle: "Medicines & precautions",
    icon: "⚕️",
    slug: "health-and-safety",
  },
  {
    title: "Beautiful Places",
    subtitle: "Hidden gems & attractions",
    icon: "📍",
    slug: "beautiful-places",
  },
];

function Home() {
  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ API call to backend
  useEffect(() => {
    async function loadPlaces() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchPlaces();
        setPlaces(data || []);
      } catch (err) {
        console.error("Error fetching places:", err);
        setError("Failed to load places. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadPlaces();
  }, []);

  // ✅ filter places for search bar
  const filteredPlaces = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return places;

    return places.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.state?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q)
    );
  }, [query, places]);

  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Travel Like a Local</h1>
          <p className="hero__subtitle">
            Discover what to wear, what to eat, and how to stay healthy with
            expert local advice for your next adventure.
          </p>

          <div className="hero__search">
            <span className="hero__search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search destinations, states, or trip types..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Popular Destinations</h2>
          <p className="section__subtitle">
            Discover amazing places with local insights
          </p>
        </div>

        {loading && <p>Loading places...</p>}
        {!loading && error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && (
          <div className="cards-grid">
            {filteredPlaces.length === 0 && (
              <p>No destinations match your search.</p>
            )}

            {filteredPlaces.map((place) => (
              <article key={place.slug} className="destination-card">
                <div className="destination-card__badge">
                  {place.climate || "Popular"}
                </div>
                <button
                  className="destination-card__favorite"
                  type="button"
                  aria-label="Save destination"
                >
                  🤍
                </button>

                <img
                  src={place.heroImage}
                  alt={place.name}
                  className="destination-card__image"
                />

                <div className="destination-card__body">
                  <h3 className="destination-card__name">{place.name}</h3>
                  <p className="destination-card__location">
                    <span>📍</span>
                    {place.state}
                  </p>
                  <p className="destination-card__description">
                    {place.shortDescription}
                  </p>
                  {place.bestTimeToVisit && (
                    <p className="destination-card__best">
                      Best: {place.bestTimeToVisit}
                    </p>
                  )}

                  <Link
                    to={`/place/${place.slug}`}
                    className="destination-card__details-link"
                  >
                    View details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* GET LOCAL ADVICE SECTION */}
      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Get Local Advice On</h2>
          <p className="section__subtitle">
            Everything you need to know to travel comfortably and safely
          </p>
        </div>

        <div className="advice-grid">
          {adviceItems.map((item) => (
            <Link
              key={item.slug}
              to={`/advice/${item.slug}`}  
              className="advice-card advice-card--link"
            >
              <div className="advice-card__icon">{item.icon}</div>
              <h3 className="advice-card__title">{item.title}</h3>
              <p className="advice-card__subtitle">{item.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
