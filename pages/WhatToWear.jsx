// src/pages/WhatToWear.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/whatToWear.css";

const guides = {
  summer: {
    title: "🌞 SUMMER GUIDE (March–June)",
    description: "What to Wear • How to Wear • Skincare",
    cities: [
      {
        name: "Agra",
        whatToWear: [
          "Light cotton shirts, loose pants, breathable kurta sets",
          "Hats/caps + sunglasses",
          "Very light footwear or sandals",
        ],
        howToWear: [
          "Prefer pastel colors (white, beige) — reflect heat",
          "Avoid denim; switch to cotton or linen",
          "Use scarves for sun protection",
        ],
        skincare: [
          "Strong sunscreen SPF 50",
          "Hydrating mist every 2–3 hours",
          "Aloe-vera gel at night",
        ],
      },
      {
        name: "Goa",
        whatToWear: [
          "Shorts, tank tops, beachwear",
          "Cotton shirts, kaftans",
          "Slippers/waterproof sandals",
        ],
        howToWear: [
          "Choose quick-dry fabrics",
          "Use anti-chafe powder (high humidity)",
          "Wear airy clothes to avoid sweat rashes",
        ],
        skincare: [
          "Reapply sunscreen every 2 hours",
          "Coconut oil or aloe vera after sun",
          "Keep skin protected from salty water with moisturizers",
        ],
      },
      {
        name: "Mumbai",
        whatToWear: [
          "Light cotton shirts, sleeveless tops",
          "Breathable trousers, skirts",
          "Lightweight sneakers",
        ],
        howToWear: [
          "Avoid heavy makeup — melts in humidity",
          "Wear anti-sweat inner layers",
          "Tie hair loosely to avoid scalp sweating",
        ],
        skincare: [
          "Gel-based moisturizer",
          "High SPF sunscreen",
          "Blotting paper for oily skin",
        ],
      },
      {
        name: "Coorg",
        whatToWear: [
          "Light full-sleeves",
          "Comfortable cotton pants",
          "Breathable trekking shoes",
        ],
        howToWear: [
          "Cover arms/legs — insect protection",
          "Carry a thin sun jacket",
          "Wear socks that dry fast",
        ],
        skincare: [
          "SPF 40",
          "Insect-repellent cream",
          "Hydrating moisturizer",
        ],
      },
      {
        name: "Ooty",
        whatToWear: [
          "Light jackets (cool even in summer)",
          "Full-sleeve shirts",
          "Comfortable sneakers",
        ],
        howToWear: [
          "Wear layers instead of single thick clothes",
          "Avoid open sandals — evenings are cold",
          "Use windproof scarves",
        ],
        skincare: [
          "Moisturizer twice a day",
          "SPF 30 (UV is high in mountains)",
          "Lip balm",
        ],
      },
      {
        name: "Ladakh",
        whatToWear: [
          "Full-sleeve cotton T-shirts",
          "UV-protection jackets",
          "Trek shoes",
        ],
        howToWear: [
          "Cover all skin — harsh sun at high altitude",
          "Wear sunglasses always",
          "Use head scarves/caps",
        ],
        skincare: [
          "SPF 50++",
          "Heavy moisturizer (air is dry)",
          "Lip balm with SPF",
        ],
      },
      {
        name: "Shimla–Manali",
        whatToWear: [
          "Light pullovers + cotton T-shirts",
          "Trekking or walking shoes",
        ],
        howToWear: [
          "Layering is key — mornings/evenings chilly",
          "Keep a windbreaker handy",
        ],
        skincare: ["SPF 40", "Hydrating cream", "Lip balm"],
      },
      {
        name: "Darjeeling",
        whatToWear: [
          "Thin sweaters",
          "Breathable trousers",
          "Walking shoes",
        ],
        howToWear: [
          "Wear a rain-resistant layer",
          "Keep head covered during strong sun",
        ],
        skincare: [
          "SPF 40",
          "Water-based moisturizer",
          "Lip balm",
        ],
      },
      {
        name: "Rishikesh",
        whatToWear: [
          "Loose cotton clothes",
          "Shorts, yoga wear",
          "Sandals for river activities",
        ],
        howToWear: [
          "Avoid heavy shoes",
          "Use quick-dry fabrics for rafting",
          "Use scarves for sun",
        ],
        skincare: [
          "SPF 50",
          "Aloe-based moisturizer",
          "Neem face wash (humidity causes acne)",
        ],
      },
      {
        name: "Varanasi",
        whatToWear: [
          "Light cotton kurtas",
          "Loose pants",
          "Comfortable sandals",
        ],
        howToWear: [
          "Breathable fabrics",
          "Avoid black (absorbs heat)",
          "Use head covers",
        ],
        skincare: [
          "SPF 50",
          "Hydrating moisturizers",
          "Face mist",
        ],
      },
    ],
  },

  winter: {
    title: "❄️ WINTER GUIDE (November–February)",
    description: "What to Wear • How to Wear • Skincare",
    cities: [
      {
        name: "Agra",
        whatToWear: [
          "Sweaters, hoodies, light jackets",
          "Closed shoes",
        ],
        howToWear: [
          "One warm inner layer + one outer jacket",
          "Keep neck and ears warm",
        ],
        skincare: [
          "Thick moisturizer",
          "SPF 30 (winter sun still strong)",
          "Lip balm",
        ],
      },
      {
        name: "Goa",
        whatToWear: [
          "Summer clothes in daytime",
          "Light jackets or shawls at night",
        ],
        howToWear: [
          "Carry shawls for breezy beach nights",
          "Avoid heavy wool — too warm for Goa",
        ],
        skincare: [
          "Light moisturizer",
          "SPF 30 (sun still strong)",
        ],
      },
      {
        name: "Mumbai",
        whatToWear: [
          "Loose cotton shirts in day",
          "Light sweater at night (occasional)",
        ],
        howToWear: [
          "No heavy winter wear needed",
          "Use cotton inner layers for comfort",
        ],
        skincare: [
          "Gel moisturizer",
          "Sunscreen",
          "Mild lip care",
        ],
      },
      {
        name: "Coorg",
        whatToWear: [
          "Sweaters, warm pants",
          "Trek shoes",
        ],
        howToWear: [
          "Layer 2–3 light warm clothes",
          "Use wool cap for morning treks",
        ],
        skincare: [
          "SPF 30",
          "Moisturizer",
          "Lip balm",
        ],
      },
      {
        name: "Ooty",
        whatToWear: [
          "Thick winter jackets",
          "Thermals",
          "Warm shoes",
        ],
        howToWear: [
          "Dress in layers",
          "Use gloves + wool caps",
        ],
        skincare: [
          "Heavy moisturizer",
          "SPF 40",
          "Lip balm",
        ],
      },
      {
        name: "Ladakh (extreme cold)",
        whatToWear: [
          "Down jacket",
          "Thermals",
          "Woolen socks",
        ],
        howToWear: [
          "4–5 layers for proper insulation",
          "Cover ears and nose fully",
        ],
        skincare: [
          "Heavy-duty cream",
          "SPF 50",
          "Medicated lip balm",
        ],
      },
      {
        name: "Shimla–Manali",
        whatToWear: [
          "Sweaters, jackets",
          "Thermals",
        ],
        howToWear: [
          "Layering to adjust indoors/outdoors",
          "Waterproof jackets for snow",
        ],
        skincare: [
          "SPF 50 (sun + snow glare)",
          "Thick moisturizer",
          "Lip balm",
        ],
      },
      {
        name: "Darjeeling",
        whatToWear: [
          "Woolen sweater",
          "Jacket",
          "Gloves",
        ],
        howToWear: [
          "Layer two warm pieces",
          "Use muffler around neck",
        ],
        skincare: [
          "Hydrating cream",
          "Lip balm",
          "SPF 30",
        ],
      },
      {
        name: "Rishikesh",
        whatToWear: [
          "Sweater + jacket",
          "Warm pants",
        ],
        howToWear: [
          "Keep feet warm with socks",
          "Layering is enough (not extreme cold)",
        ],
        skincare: [
          "Moisturizer",
          "Sunscreen in daytime",
        ],
      },
      {
        name: "Varanasi",
        whatToWear: [
          "Sweaters",
          "Warm shawls",
          "Closed shoes",
        ],
        howToWear: [
          "Cover head at ghats (windy)",
          "Layer soft wool",
        ],
        skincare: [
          "Thick moisturizer",
          "SPF 30",
        ],
      },
    ],
  },

  monsoon: {
    title: "🌧️ RAINY / MONSOON GUIDE (July–September)",
    description: "What to Wear • How to Wear • Skincare",
    cities: [
      {
        name: "Agra",
        whatToWear: [
          "Quick-dry clothes",
          "Waterproof sandals",
        ],
        howToWear: [
          "Avoid jeans (stay wet for long)",
          "Carry a rain jacket",
        ],
        skincare: [
          "Light moisturizer",
          "Anti-fungal powder",
        ],
      },
      {
        name: "Goa",
        whatToWear: [
          "Quick-dry shorts",
          "Rainproof jackets",
        ],
        howToWear: [
          "Use rubber sandals",
          "Avoid leather footwear",
        ],
        skincare: [
          "Waterproof sunscreen",
          "Anti-frizz hair serum",
        ],
      },
      {
        name: "Mumbai (heavy monsoon)",
        whatToWear: [
          "Raincoat + sandals",
          "Fast-dry fabrics",
        ],
        howToWear: [
          "Avoid white/light clothes (mud splashes)",
          "Use waterproof bag covers",
        ],
        skincare: [
          "Anti-fungal foot/skin care",
          "Light gel moisturizer",
        ],
      },
      {
        name: "Coorg",
        whatToWear: [
          "Rainproof jacket",
          "Full sleeves (for insects)",
        ],
        howToWear: [
          "Wear trekking shoes with good grip",
          "Carry umbrella",
        ],
        skincare: [
          "SPF 30",
          "Mosquito repellent",
        ],
      },
      {
        name: "Ooty",
        whatToWear: [
          "Light jackets",
          "Waterproof footwear",
        ],
        howToWear: [
          "Layer for both cold and rain",
          "Keep head dry with hoods/caps",
        ],
        skincare: [
          "Moisturizer",
          "SPF even on cloudy days",
        ],
      },
      {
        name: "Ladakh",
        whatToWear: [
          "Light jackets",
          "Trek pants",
        ],
        howToWear: [
          "Wear waterproof outer layer on roads",
          "Protect shoes from water",
        ],
        skincare: [
          "SPF 50",
          "Heavy moisturizer",
        ],
      },
      {
        name: "Shimla–Manali",
        whatToWear: [
          "Raincoat",
          "Joggers or track pants",
        ],
        howToWear: [
          "Avoid heavy boots that stay wet",
          "Layer with thin jacket",
        ],
        skincare: [
          "Anti-humidity skincare",
          "Light moisturizer",
        ],
      },
      {
        name: "Darjeeling (very wet)",
        whatToWear: [
          "Raincoat",
          "Waterproof sneakers",
        ],
        howToWear: [
          "Cover hair + keep spare socks",
          "Avoid cotton pants",
        ],
        skincare: [
          "SPF",
          "Light hydrating cream",
        ],
      },
      {
        name: "Rishikesh",
        whatToWear: [
          "Quick-dry outfits",
          "Sandals",
        ],
        howToWear: [
          "Avoid slippery shoes",
          "Carry thin rainwear",
        ],
        skincare: [
          "Anti-fungal care",
          "Mild moisturizer",
        ],
      },
      {
        name: "Varanasi",
        whatToWear: [
          "Shorts, quick-dry pants",
          "Rain slippers",
        ],
        howToWear: [
          "Avoid heavy clothes",
          "Use waterproof covers for bags",
        ],
        skincare: [
          "Light sunscreen",
          "Anti-bacterial soap",
        ],
      },
    ],
  },
};

function WhatToWear() {
  const [activeTab, setActiveTab] = useState("summer");

  const current = guides[activeTab];

  return (
    <div className="wtw">
      <div className="wtw__top">
        <Link to="/" className="wtw__back">
          ← Back to Home
        </Link>

        <h1 className="wtw__title">What to Wear — Seasonal Guide</h1>
        <p className="wtw__subtitle">
          Plan your outfits, skincare, and comfort based on city and season.
        </p>
      </div>

      {/* Tabs */}
      <div className="wtw__tabs">
        <button
          type="button"
          className={`wtw__tab ${
            activeTab === "summer" ? "wtw__tab--active" : ""
          }`}
          onClick={() => setActiveTab("summer")}
        >
          🌞 Summer (Mar–Jun)
        </button>
        <button
          type="button"
          className={`wtw__tab ${
            activeTab === "winter" ? "wtw__tab--active" : ""
          }`}
          onClick={() => setActiveTab("winter")}
        >
          ❄ Winter (Nov–Feb)
        </button>
        <button
          type="button"
          className={`wtw__tab ${
            activeTab === "monsoon" ? "wtw__tab--active" : ""
          }`}
          onClick={() => setActiveTab("monsoon")}
        >
          🌧 Monsoon (Jul–Sep)
        </button>
      </div>

      {/* Active tab content */}
      <section className="wtw__section">
        <h2>{current.title}</h2>
        <p className="wtw__section-sub">{current.description}</p>

        <div className="wtw__grid">
          {current.cities.map((city) => (
            <article key={city.name} className="wtw__card">
              <h3>{city.name}</h3>

              {city.whatToWear && (
                <>
                  <h4>What to wear:</h4>
                  <ul>
                    {city.whatToWear.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {city.howToWear && (
                <>
                  <h4>How to wear:</h4>
                  <ul>
                    {city.howToWear.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {city.skincare && (
                <>
                  <h4>Skincare:</h4>
                  <ul>
                    {city.skincare.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default WhatToWear;
