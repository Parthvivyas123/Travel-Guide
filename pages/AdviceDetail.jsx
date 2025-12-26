// src/pages/AdviceDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAdviceBySlug } from "../services/adviceApi";
import "../styles/AdviceDetail.css"; // create later or reuse Home styles

function AdviceDetail() {
  const { slug } = useParams();

  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAdvice() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchAdviceBySlug(slug);
        setAdvice(data);
      } catch (err) {
        console.error("Error fetching advice:", err);
        setError("Failed to load advice. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadAdvice();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="advice-detail-page">
        <p>Loading advice...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="advice-detail-page">
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/">← Back to home</Link>
      </div>
    );
  }

  if (!advice) {
    return (
      <div className="advice-detail-page">
        <p>Advice not found.</p>
        <Link to="/">← Back to home</Link>
      </div>
    );
  }

  return (
    <section className="advice-detail-page">
      <Link to="/" className="advice-detail__back">
        ← Back to home
      </Link>

      <header className="advice-detail__header">
        <div className="advice-detail__icon">{advice.icon}</div>
        <div>
          <h1 className="advice-detail__title">{advice.title}</h1>
          {advice.subtitle && (
            <p className="advice-detail__subtitle">{advice.subtitle}</p>
          )}
        </div>
      </header>

      {/* Sections (paragraphs) */}
      {Array.isArray(advice.sections) && advice.sections.length > 0 && (
        <div className="advice-detail__sections">
          {advice.sections.map((section) => (
            <article key={section.heading} className="advice-detail__section">
              {section.heading && <h2>{section.heading}</h2>}
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      )}

      {/* Tips */}
      {Array.isArray(advice.tips) && advice.tips.length > 0 && (
        <div className="advice-detail__section advice-detail__tips">
          <h2>Quick Tips</h2>
          <ul>
            {advice.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Destinations block: best time, prices, notes */}
      {Array.isArray(advice.destinations) && advice.destinations.length > 0 && (
        <div className="advice-detail__section advice-detail__destinations">
          <h2>Best Places & When to Go</h2>
          <div className="advice-destinations-grid">
            {advice.destinations.map((d) => (
              <div key={d.name} className="advice-destination-card">
                <h3>{d.name}</h3>
                {d.bestTime && (
                  <p>
                    <strong>Best time:</strong> {d.bestTime}
                  </p>
                )}
                {d.priceRange && (
                  <p>
                    <strong>Typical cost:</strong> {d.priceRange}
                  </p>
                )}
                {d.notes && <p>{d.notes}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default AdviceDetail;
