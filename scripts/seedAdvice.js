import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";
import Advice from "../src/models/Advice.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedAdvice() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for advice seeding");

    await Advice.deleteMany({});
    console.log("Old advice documents cleared");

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
          "Keep one set of quick-dry clothes for trekking or beach activities.",
        ],
        destinations: [
          {
            name: "Goa",
            bestTime: "October – March",
            priceRange: "₹500–1500 for beachwear",
            notes: "Light cotton outfits, shorts, flip-flops and a hat are ideal.",
          },
          {
            name: "Shimla–Manali",
            bestTime: "March – June, December – January",
            priceRange: "₹1500–4000 for winter jackets and thermals",
            notes: "Layered winter clothing, gloves and caps are essential in winter.",
          },
          {
            name: "Ladakh",
            bestTime: "May – September",
            priceRange: "₹2000–6000 for high-altitude gear",
            notes:
              "Carry thermal layers, a windproof jacket and good quality trekking shoes.",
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
            heading: "Sun Protection in Coastal & Hot Areas",
            body:
              "In sunny and humid regions such as Goa and Mumbai, strong UV rays and sweat can irritate the skin. Use a broad-spectrum sunscreen with at least SPF 50 and reapply every 3–4 hours, especially if you are swimming or sweating. Lightweight, non-greasy formulas work best in the heat, and pairing sunscreen with sunglasses, a cap and light clothing gives you extra protection.",
          },
          {
            heading: "Hydration in Cold & Dry Climates",
            body:
              "In hill stations and high-altitude destinations like Shimla, Manali and Ladakh, the air is dry and can quickly dehydrate your skin and lips. Use a rich moisturizer twice a day, apply lip balm with SPF and avoid excessively hot showers that strip your skin’s natural oils. Drinking plenty of water and using a gentle face wash helps keep your skin comfortable in these conditions.",
          },
        ],
        tips: [
          "Always carry a small sunscreen tube and lip balm in your day bag.",
          "Use aloe vera gel or a soothing cream after long hours in the sun.",
          "In dry climates, moisturize hands and face before bed.",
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
              "Every region has signature dishes that reflect its culture and ingredients. Mumbai is famous for vada pav, pav bhaji and street-side chaats, while Goa offers flavourful fish curries, prawn balchão and desserts like bebinca. In Varanasi, kachori sabzi, lassi and Banarasi paan are iconic, and in the hills, comforting dishes like thukpa, siddu and momos are must-tries.",
          },
          {
            heading: "Street Food vs Sit-down Meals",
            body:
              "Street food is a great way to explore local flavours at a low cost, but choose busy, hygienic stalls where food is cooked fresh in front of you. For seafood or meat dishes in coastal regions, prefer popular shacks or restaurants that have good turnover. In spiritual towns like Rishikesh and Varanasi, you can find many vegetarian and sattvic options that are light yet flavourful.",
          },
        ],
        tips: [
          "Start with small portions when trying new street food.",
          "Drink bottled or filtered water if you have a sensitive stomach.",
          "Ask locals or homestay hosts where they like to eat.",
        ],
        destinations: [
          {
            name: "Mumbai",
            bestTime: "Year-round",
            priceRange: "₹20–150 per item for street food",
            notes: "Try vada pav, pav bhaji, sev puri and cutting chai from busy stalls.",
          },
          {
            name: "Goa",
            bestTime: "October – March",
            priceRange: "₹200–500 per dish in beach shacks",
            notes:
              "Seafood thali, Goan fish curry and bebinca are popular choices.",
          },
          {
            name: "Varanasi",
            bestTime: "November – February",
            priceRange: "₹20–250 per item",
            notes: "Don’t miss kachori sabzi, lassi and traditional Banarasi paan.",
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
              "Carrying a small personal health kit can save you time and discomfort. Include paracetamol, basic pain relievers, antacids, motion-sickness tablets, antihistamines for allergies, antiseptic cream, band-aids and ORS sachets for dehydration. Keep your regular prescription medicines with their original labels and a copy of your prescription.",
          },
          {
            heading: "Local Safety & Hygiene",
            body:
              "In busy cities and markets, keep your valuables secure and avoid carrying large amounts of cash. Choose clean food stalls and drink safe water to reduce the chances of stomach infections. In high-altitude regions like Ladakh, take at least a day to acclimatize, avoid heavy exertion on the first day and drink plenty of warm fluids. Always check weather forecasts before planning treks or outdoor activities.",
          },
        ],
        tips: [
          "Keep emergency contacts and hotel details saved on your phone.",
          "Buy travel insurance for high-altitude or adventure trips.",
          "Inform someone about your day plan when travelling solo.",
        ],
        destinations: [
          {
            name: "Ladakh",
            bestTime: "May – September",
            priceRange: "₹200–600 for basic medicines locally",
            notes:
              "Acclimatize properly, avoid alcohol initially and consult a doctor about altitude medication if needed.",
          },
          {
            name: "Rishikesh",
            bestTime: "September – November, February – April",
            priceRange: "₹500–1500 for rafting and safety gear (via operators)",
            notes: "Choose licensed adventure operators and always wear safety gear.",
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
            heading: "Explore Iconic Landscapes",
            body:
              "India offers a wide range of landscapes, from tropical beaches to snow-covered mountains and silent deserts. Coastal destinations like Goa and Mumbai are perfect for sunsets, sea walks and water sports, while hill stations such as Shimla–Manali and Darjeeling charm travellers with pine forests, misty mornings and panoramic viewpoints. In the far north, Ladakh’s stark mountains and blue lakes create some of the most dramatic scenery in the country.",
          },
          {
            heading: "Mix Sightseeing with Experiences",
            body:
              "Combine famous attractions with local experiences to make your trip memorable. Take a sunrise boat ride in Varanasi, go rafting or camping in Rishikesh, try paragliding in Manali or ride a bike across high passes in Ladakh. These activities help you connect with nature and local culture instead of just ticking spots off a list.",
          },
        ],
        tips: [
          "Start outdoor activities early in the morning for better weather and fewer crowds.",
          "Pre-book adventure activities in peak season.",
          "Always check if attractions are open during monsoon or winter.",
        ],
        destinations: [
          {
            name: "Goa",
            bestTime: "October – March",
            priceRange: "₹1000–2500 for water sports and sunset cruises",
            notes: "Enjoy beach sunsets, water sports and heritage walks in Old Goa.",
          },
          {
            name: "Rishikesh",
            bestTime: "September – November, February – April",
            priceRange: "₹500–1500 for rafting and camping packages",
            notes:
              "Combines spiritual ghats, yoga retreats and adventure activities like rafting.",
          },
          {
            name: "Shimla–Manali",
            bestTime: "March – June, December – January",
            priceRange: "₹1500–3500 for paragliding or skiing experiences",
            notes:
              "Snow activities in winter, scenic valley views and adventure sports in Solang Valley.",
          },
          {
            name: "Ladakh",
            bestTime: "May – September",
            priceRange: "₹1200–2000 per day for bike rentals; tours vary",
            notes:
              "Stunning drives, high passes, Pangong Lake and Nubra Valley make it ideal for road trips.",
          },
        ],
      },
    ];

    await Advice.insertMany(adviceDocs);
    console.log(`Inserted ${adviceDocs.length} advice topics.`);
  } catch (err) {
    console.error("Error seeding advice:", err);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected after advice seeding");
  }
}

seedAdvice();
