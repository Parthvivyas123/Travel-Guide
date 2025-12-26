// scripts/seedPlaces.js
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

import Place from "../src/models/Place.js";
import Advice from "../src/models/Advice.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for seeding");

    /* -------------------------------------
       1️⃣  SEED PLACES (from places.json)
    -------------------------------------- */

    const placesFilePath = path.join(__dirname, "..", "data", "places.json");
    const raw = fs.readFileSync(placesFilePath, "utf-8");
    const places = JSON.parse(raw);

    await Place.deleteMany({});
    console.log("Cleared existing places");

    const placeDocs = places.map((p) => ({
      name: p.name,
      slug: p.slug || String(p.id),
      state: p.state,
      heroImage: p.heroImage,
      shortDescription: p.shortDescription,
      longDescription: p.longDescription || "",
      climate: p.climate,
      bestTimeToVisit: p.bestTimeToVisit,
      highlights: p.highlights || [],
    }));

    await Place.insertMany(placeDocs);
    console.log(`Inserted ${placeDocs.length} places`);

    /* -------------------------------------
       2️⃣  SEED ADVICE (inline JSON)
    -------------------------------------- */

    await Advice.deleteMany({});
    console.log("Cleared existing advice content");

    const adviceDocs = [
      {
        slug: "what-to-wear",
        title: "What to Wear",
        subtitle: "Climate-appropriate clothing",
        icon: "👗",
        sections: [
          {
            heading: "Dress for the Weather",
            body:
              "Your clothing should match the local climate and season. In hot and humid places like Mumbai and Goa, light cotton clothes, breathable fabrics and open footwear help you stay comfortable throughout the day. In contrast, hill stations such as Shimla–Manali and Ladakh require layering: thermal innerwear, sweaters, fleece jackets and windproof outer layers.",
          },
          {
            heading: "Smart Packing for All Seasons",
            body:
              "Carry at least one light jacket, a pair of comfortable walking shoes and a compact rain layer such as a poncho or foldable umbrella. Quick-dry T–shirts and trousers are especially useful in monsoon or during outdoor activities. For cold regions, pack woollen socks, gloves and a scarf to protect your extremities from wind and low temperatures.",
          },
        ],
        tips: [
          "Choose breathable fabrics like cotton or linen for hot regions.",
          "Layer your clothing in hill stations so you can adjust to temperatures.",
          "Keep one set of quick-dry clothes for trekking/beach activities.",
        ],
        destinations: [
          {
            name: "Goa",
            bestTime: "October – March",
            priceRange: "₹500–1500 for beachwear",
            notes: "Cotton clothes, flip-flops, hats ideal.",
          },
          {
            name: "Shimla–Manali",
            bestTime: "March–June, Dec–Jan",
            priceRange: "₹1500–4000 for winter wear",
            notes: "Thermals, jackets, gloves are necessary.",
          },
          {
            name: "Ladakh",
            bestTime: "May–Sept",
            priceRange: "₹2000–6000 for high-altitude gear",
            notes: "Thermals + windproof jackets required.",
          },
        ],
      },

      {
        slug: "skincare-tips",
        title: "Skincare Tips",
        subtitle: "Protect your skin locally",
        icon: "🧴",
        sections: [
          {
            heading: "Sun Protection",
            body:
              "In sunny regions like Goa and Mumbai, strong UV rays can irritate the skin. Use SPF 50 sunscreen and reapply every 3–4 hours, especially after sweating or swimming. Keep aloe vera gel handy to soothe sun-exposed skin.",
          },
          {
            heading: "Cold & Dry Regions",
            body:
              "Hill stations such as Shimla, Manali and Ladakh have dry air that can dehydrate skin quickly. Use rich moisturizers, lip balms with SPF and avoid long hot showers. Drink plenty of water to avoid dryness.",
          },
        ],
        tips: [
          "Always carry sunscreen in your backpack.",
          "Use hydrating moisturizers before bed.",
          "Use lip balm regularly in cold areas.",
        ],
        destinations: [],
      },

      {
        slug: "local-food",
        title: "Local Food",
        subtitle: "Must-try dishes & drinks",
        icon: "🍜",
        sections: [
          {
            heading: "Taste the Local Specialities",
            body:
              "Mumbai’s street food like vada pav and pav bhaji offer delicious flavors. Goa is famous for seafood curries and desserts like bebinca. Varanasi serves kachori sabzi and traditional lassi. Hills offer comfort foods like thukpa and siddu.",
          },
          {
            heading: "Street Food Tips",
            body:
              "Choose hygienic and busy stalls. Watch food being cooked fresh. Drink bottled water if you have a sensitive stomach. Ask locals for recommendations to find the best spots.",
          },
        ],
        tips: [
          "Try small portions first.",
          "Avoid raw salads from street vendors.",
          "Drink only bottled or filtered water.",
        ],
        destinations: [
          {
            name: "Mumbai",
            bestTime: "Year-round",
            priceRange: "₹20–150 (street food)",
            notes: "Try vada pav, sev puri, pav bhaji.",
          },
          {
            name: "Goa",
            bestTime: "Oct–Mar",
            priceRange: "₹200–500",
            notes: "Seafood thalis and Goan desserts.",
          },
          {
            name: "Varanasi",
            bestTime: "Nov–Feb",
            priceRange: "₹20–250",
            notes: "Kachori sabzi, lassi, Banarasi paan.",
          },
        ],
      },

      {
        slug: "health-and-safety",
        title: "Health & Safety",
        subtitle: "Medicines & precautions",
        icon: "⚕️",
        sections: [
          {
            heading: "Basic Travel Health Kit",
            body:
              "Carry paracetamol, motion sickness tablets, antacids, ORS, band-aids and antiseptic. Keep prescription medicines in original packaging.",
          },
          {
            heading: "Altitude & Adventure Safety",
            body:
              "Ladakh requires acclimatization of 1–2 days. Avoid alcohol on arrival. In Rishikesh, choose licensed rafting operators and always wear life jackets.",
          },
        ],
        tips: [
          "Save emergency numbers.",
          "Buy travel insurance if doing adventure sports.",
          "Inform someone about your travel plans.",
        ],
        destinations: [
          {
            name: "Ladakh",
            bestTime: "May–Sept",
            priceRange: "₹200–600 for medicines",
            notes: "Rest 24 hrs on arrival, drink warm water.",
          },
          {
            name: "Rishikesh",
            bestTime: "Sept–Nov, Feb–Apr",
            priceRange: "₹500–1500 (rafting)",
            notes: "Raft only with licensed operators.",
          },
        ],
      },

      {
        slug: "beautiful-places",
        title: "Beautiful Places & Fun Activities",
        subtitle: "Hidden gems & attractions",
        icon: "📍",
        sections: [
          {
            heading: "Explore Scenic Landscapes",
            body:
              "Goa’s beaches, Shimla–Manali’s mountains and Ladakh’s high-altitude lakes offer unmatched beauty. Combine viewpoint visits with peaceful walks and sunrise experiences.",
          },
          {
            heading: "Try Local Adventures",
            body:
              "Enjoy water sports in Goa, rafting in Rishikesh, paragliding in Manali or stargazing in Ladakh. These activities help you experience destinations deeply.",
          },
        ],
        tips: [
          "Start outdoor activities early.",
          "Pre-book during peak season.",
          "Check local weather conditions.",
        ],
        destinations: [
          {
            name: "Goa",
            bestTime: "Oct–Mar",
            priceRange: "₹1000–2500 (water sports)",
            notes: "Perfect for sunsets, cruises, heritage walks.",
          },
          {
            name: "Rishikesh",
            bestTime: "Sept–Nov, Feb–Apr",
            priceRange: "₹500–1500 (rafting)",
            notes: "Ideal for adventure + spiritual experiences.",
          },
          {
            name: "Shimla–Manali",
            bestTime: "Mar–Jun, Dec–Jan",
            priceRange: "₹1500–3500 (paragliding/skiing)",
            notes: "Great for snow activities and mountain views.",
          },
          {
            name: "Ladakh",
            bestTime: "May–Sept",
            priceRange: "₹1200–2000/day bike rental",
            notes: "Perfect for road trips, trekking and lakes.",
          },
        ],
      },
    ];

    await Advice.insertMany(adviceDocs);
    console.log(`Inserted ${adviceDocs.length} advice topics`);

  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
}

seed();
