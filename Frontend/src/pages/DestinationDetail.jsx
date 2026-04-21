import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const buttonStyle = {
  backgroundColor: "#4f46e5",
  color: "#fff",
  border: "none",
  padding: "12px 18px",
  borderRadius: "10px",
  fontWeight: 700,
  cursor: "pointer",
  transition: "transform 0.2s ease, background 0.2s ease",
  minWidth: "160px"
};

const smallButtonStyle = {
  ...buttonStyle,
  padding: "10px 14px",
  fontSize: "14px",
  minWidth: "auto"
};

const destinationData = {
  "paris-france": {
    title: "Paris, France",
    subtitle: "The City of Light — romance, culture, and unforgettable cuisine.",
    heroImage:
      "https://picsum.photos/id/1015/1400/800",
    description:
      "Wander cobblestone streets, admire world-famous museums, and enjoy café culture in a city that feels magical year-round.",
    highlights: [
      "Iconic landmarks: Eiffel Tower, Louvre, Notre-Dame",
      "World-class museums and galleries",
      "Charming neighborhoods and boulangeries",
      "River cruises along the Seine"
    ],
    topAttractions: [
      "Climb the Eiffel Tower and catch sunset views",
      "Explore the Louvre and see the Mona Lisa",
      "Walk through Montmartre and visit Sacré-Cœur",
      "Stroll the Champs-Élysées and relax in Jardin du Luxembourg"
    ],
    bestTime: "April to June and September to October (mild weather and smaller crowds)",
    travelTips: [
      "Buy museum tickets in advance to skip lines.",
      "Use the Metro for fast and affordable travel.",
      "Try a pastry from a local bakery each morning.",
      "Keep an eye on pickpockets in busy tourist areas."
    ],
    quickFacts: {
      currency: "Euro (EUR)",
      language: "French",
      timeZone: "CET (UTC+1)",
      idealFor: "Romantic getaways, art lovers, foodies"
    },
    gallery: [
      "https://picsum.photos/id/1015/1200/800",
      "https://picsum.photos/id/1016/1200/800",
      "https://picsum.photos/id/1018/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Classic Paris",
        details: "Eiffel Tower, Seine river cruise, and dinner in the Latin Quarter."
      },
      {
        day: "Day 2",
        title: "Art & Culture",
        details: "Morning at the Louvre, afternoon in Le Marais, evening at a jazz club."
      },
      {
        day: "Day 3",
        title: "Hidden gems",
        details: "Explore Canal Saint-Martin and browse local boutiques."
      }
    ]
  },
  "tokyo-japan": {
    title: "Tokyo, Japan",
    subtitle: "A high-energy metropolis where tradition meets futuristic wonder.",
    heroImage:
      "https://picsum.photos/id/1019/1400/800",
    description:
      "Dive into neon-lit streets, serene temples, and a food scene that ranges from ramen stalls to Michelin-starred sushi.",
    highlights: [
      "Vibrant neighborhoods like Shibuya and Shinjuku",
      "Historic temples and zen gardens",
      "World-renowned sushi and street food",
      "High-tech shopping and entertainment"
    ],
    topAttractions: [
      "Visit Senso-ji Temple in Asakusa",
      "Cross the iconic Shibuya Scramble",
      "Explore teamLab’s art installations",
      "Relax in Ueno Park or a quiet tea house"
    ],
    bestTime: "March to May (cherry blossoms) or October to November (fall foliage)",
    travelTips: [
      "Purchase a prepaid Suica/Pasmo card for transit.",
      "Learn basic Japanese phrases — locals appreciate the effort.",
      "Book popular restaurants weeks in advance.",
      "Carry cash — many smaller shops don’t take cards."
    ],
    quickFacts: {
      currency: "Japanese Yen (JPY)",
      language: "Japanese",
      timeZone: "JST (UTC+9)",
      idealFor: "Tech explorers, food lovers, culture seekers"
    },
    gallery: [
      "https://picsum.photos/id/1025/1200/800",
      "https://picsum.photos/id/1024/1200/800",
      "https://picsum.photos/id/1011/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "City highlights",
        details: "Start in Asakusa, cross Shibuya, and end at the Tokyo Skytree."
      },
      {
        day: "Day 2",
        title: "Culture & cuisine",
        details: "Explore Tsukiji Outer Market and visit the Meiji Shrine."
      },
      {
        day: "Day 3",
        title: "Modern Tokyo",
        details: "See cutting-edge tech in Odaiba and enjoy nightlife in Roppongi."
      }
    ]
  },
  "bali-indonesia": {
    title: "Bali, Indonesia",
    subtitle: "Island paradise with beaches, temples, and lush rice terraces.",
    heroImage:
      "https://picsum.photos/id/1040/1400/800",
    description:
      "Relax on golden beaches, explore iconic temples, and recharge with wellness retreats in one of the world’s most beloved islands.",
    highlights: [
      "Beach clubs and surf spots",
      "Spiritual temples and cultural performances",
      "Luxury villas and affordable stays",
      "Yoga retreats and wellness experiences"
    ],
    topAttractions: [
      "Watch sunrise at Mount Batur",
      "Visit the terraces of Tegallalang",
      "Relax on Seminyak Beach",
      "Experience a traditional Balinese dance show"
    ],
    bestTime: "April to October (dry season)",
    travelTips: [
      "Rent a scooter for easy island exploration.",
      "Respect local customs at temples.",
      "Sip fresh coconut water to stay hydrated.",
      "Bring reef-safe sunscreen for beach days."
    ],
    quickFacts: {
      currency: "Indonesian Rupiah (IDR)",
      language: "Indonesian (Bahasa)",
      timeZone: "WITA (UTC+8)",
      idealFor: "Beach lovers, wellness seekers, nature explorers"
    },
    gallery: [
      "https://picsum.photos/id/1043/1200/800",
      "https://picsum.photos/id/1044/1200/800",
      "https://picsum.photos/id/1042/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Beach & sunset",
        details: "Spend the day in Seminyak and end with a sunset at Tanah Lot." 
      },
      {
        day: "Day 2",
        title: "Ubud adventure",
        details: "Explore rice terraces, the monkey forest, and art markets."
      },
      {
        day: "Day 3",
        title: "Relax & recharge",
        details: "Enjoy a spa day and a yoga session by the rice fields."
      }
    ]
  },
  "new-york-usa": {
    title: "New York, USA",
    subtitle: "The city that never sleeps — culture, dining, and endless energy.",
    heroImage:
      "https://picsum.photos/id/1016/1400/800",
    description:
      "From Broadway shows to rooftop bars, New York delivers iconic landmarks and neighborhoods that never stop moving.",
    highlights: [
      "Times Square and Broadway shows",
      "Central Park and skyline views",
      "World-class museums and dining",
      "Neighborhoods with unique vibes"
    ],
    topAttractions: [
      "Walk the High Line and explore Chelsea Market",
      "See Central Park and the Met Museum",
      "Visit the Statue of Liberty and Ellis Island",
      "Enjoy the view from Rockefeller Center or One World Observatory"
    ],
    bestTime: "April to June and September to early November",
    travelTips: [
      "Buy a MetroCard for subway travel.",
      "Book popular attractions in advance.",
      "Try a classic New York bagel for breakfast.",
      "Wear comfortable shoes — you’ll walk a lot."
    ],
    quickFacts: {
      currency: "US Dollar (USD)",
      language: "English",
      timeZone: "EST/EDT (UTC-5/UTC-4)",
      idealFor: "City explorers, theater-goers, food lovers"
    },
    gallery: [
      "https://picsum.photos/id/1025/1200/800",
      "https://picsum.photos/id/1027/1200/800",
      "https://picsum.photos/id/1028/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Manhattan classics",
        details: "Times Square, Central Park, and a Broadway show."
      },
      {
        day: "Day 2",
        title: "Neighborhood hop",
        details: "Explore SoHo, Greenwich Village, and the Brooklyn Bridge."
      },
      {
        day: "Day 3",
        title: "Culture day",
        details: "Visit the MET, MoMA, and enjoy dinner in Hell's Kitchen."
      }
    ]
  },
  "dubai-uae": {
    title: "Dubai, UAE",
    subtitle: "Luxury, futuristic design, and desert adventures.",
    heroImage:
      "https://picsum.photos/id/1011/1400/800",
    description:
      "From towering skyscrapers to desert dunes, Dubai blends opulence with endless shopping and entertainment.",
    highlights: [
      "Iconic buildings like Burj Khalifa",
      "Desert safaris and dune bashing",
      "Luxury shopping and dining",
      "Family-friendly theme parks"
    ],
    topAttractions: [
      "Ascend Burj Khalifa and visit Dubai Mall",
      "Go on a desert safari with a sunset dinner",
      "Explore the historic Al Fahidi district",
      "Visit the Miracle Garden (seasonal)"
    ],
    bestTime: "November to March (mild temperatures)",
    travelTips: [
      "Stay hydrated and wear sunscreen.",
      "Respect local customs and dress codes.",
      "Use the Metro for easy city travel.",
      "Book desert activities in advance."
    ],
    quickFacts: {
      currency: "United Arab Emirates Dirham (AED)",
      language: "Arabic (English widely spoken)",
      timeZone: "GST (UTC+4)",
      idealFor: "Luxury travelers, families, shoppers"
    },
    gallery: [
      "https://picsum.photos/id/1003/1200/800",
      "https://picsum.photos/id/1005/1200/800",
      "https://picsum.photos/id/1006/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Skyline & luxury",
        details: "Burj Khalifa, Dubai Mall, and fountain show."
      },
      {
        day: "Day 2",
        title: "Culture & desert",
        details: "Visit Al Fahidi, then enjoy a desert safari."
      },
      {
        day: "Day 3",
        title: "Relax & explore",
        details: "Spend time at Jumeirah Beach and visit the Dubai Frame."
      }
    ]
  },
  "barcelona-spain": {
    title: "Barcelona, Spain",
    subtitle: "Art, tapas, and seaside charm on the Mediterranean.",
    heroImage:
      "https://picsum.photos/id/1041/1400/800",
    description:
      "Discover Gaudí’s masterpieces, stroll lively markets, and soak in sun-soaked beaches in this vibrant city.",
    highlights: [
      "Architectural wonders by Gaudí",
      "Tapas bars and lively food markets",
      "Beaches and beachfront promenades",
      "Historic Gothic Quarter"
    ],
    topAttractions: [
      "Visit Sagrada Familia and Park Güell",
      "Explore La Rambla and Mercado de la Boqueria",
      "Relax at Barceloneta Beach",
      "See art at Picasso Museum"
    ],
    bestTime: "May to June and September to October",
    travelTips: [
      "Try tapas with friends in a busy bar.",
      "Book Gaudí attractions early.",
      "Keep an eye on your belongings in busy areas.",
      "Use metro and walk to discover neighborhoods."
    ],
    quickFacts: {
      currency: "Euro (EUR)",
      language: "Spanish (Catalan widely spoken)",
      timeZone: "CET (UTC+1)",
      idealFor: "Art lovers, foodies, beach seekers"
    },
    gallery: [
      "https://picsum.photos/id/1035/1200/800",
      "https://picsum.photos/id/1036/1200/800",
      "https://picsum.photos/id/1037/1200/800"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Gaudí day",
        details: "Visit Sagrada Familia and Park Güell, then enjoy tapas."
      },
      {
        day: "Day 2",
        title: "Market & beach",
        details: "Explore La Boqueria, wander Gothic Quarter, relax at the beach."
      },
      {
        day: "Day 3",
        title: "Art & sunset",
        details: "See Picasso Museum and watch sunset from Montjuïc."
      }
    ]
  }
};

const DestinationDetail = () => {
  const { destinationId } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const itineraryId = "destination-itinerary";
  const destination = destinationData[destinationId];

  if (!destination) {
    return (
      <main style={{ padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "16px" }}>Destination not found</h1>
        <p style={{ marginBottom: "32px" }}>
          The destination you are looking for does not exist. Please return to the home page and choose another destination.
        </p>
        <button
          style={{
            backgroundColor: "#6a6cf8",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </main>
    );
  }

  return (
    <main style={{ padding: "80px 20px", maxWidth: "960px", margin: "0 auto" }}>
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "46px", marginBottom: "12px" }}>{destination.title}</h1>
        <p style={{ fontSize: "18px", color: "#4b4f63", marginBottom: "10px" }}>
          {destination.subtitle}
        </p>
        <p style={{ maxWidth: "760px", margin: "0 auto", color: "#5b5f71" }}>
          {destination.description}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            marginTop: "26px"
          }}
        >
          <button
            style={buttonStyle}
            onClick={() => navigate("/services/flight-booking")}
          >
            Book Flights
          </button>
          <button
            style={buttonStyle}
            onClick={() => navigate("/services/hotel-reservations")}
          >
            Book Hotels
          </button>
          <button
            style={buttonStyle}
            onClick={() => navigate("/services/tour-packages")}
          >
            Tour Packages
          </button>
          <button
            style={buttonStyle}
            onClick={() => navigate("/services/online-support")}
          >
            Need Help?
          </button>
          <button
            style={{
              ...buttonStyle,
              backgroundColor: saved ? "#16a34a" : "#f97316",
              border: "none"
            }}
            onClick={() => setSaved((prev) => !prev)}
          >
            {saved ? "Saved to trip ✅" : "Save this destination"}
          </button>
        </div>
      </header>

      {destination.heroImage && (
        <div
          style={{
            margin: "0 auto 45px",
            maxWidth: "920px",
            borderRadius: "18px",
            overflow: "hidden",
            boxShadow: "0 18px 45px rgba(0,0,0,0.12)"
          }}
        >
          <img
            src={destination.heroImage}
            alt={destination.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://via.placeholder.com/1200x800?text=Image+not+available";
            }}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      )}

      {(destination.quickFacts || (destination.gallery && destination.gallery.length)) && (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "26px",
            marginBottom: "50px"
          }}
        >
          {destination.quickFacts && (
            <div
              style={{
                background: "#ffffff",
                padding: "26px",
                borderRadius: "18px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
              }}
            >
              <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Quick facts</h2>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {Object.entries(destination.quickFacts).map(([label, value]) => (
                    <tr key={label}>
                      <td
                        style={{
                          padding: "10px 12px",
                          borderBottom: "1px solid rgba(0,0,0,0.08)",
                          fontWeight: 700,
                          width: "45%",
                          color: "#1f2937"
                        }}
                      >
                        {label.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                      </td>
                      <td
                        style={{
                          padding: "10px 12px",
                          borderBottom: "1px solid rgba(0,0,0,0.08)",
                          color: "#4b5563"
                        }}
                      >
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {destination.gallery && destination.gallery.length > 0 && (
            <div
              style={{
                background: "#ffffff",
                padding: "26px",
                borderRadius: "18px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
              }}
            >
              <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Photo gallery</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                  gap: "12px"
                }}
              >
                {destination.gallery.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`${destination.title} photo ${idx + 1}`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://via.placeholder.com/400x240?text=Image+not+available";
                    }}
                    style={{
                      width: "100%",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "12px"
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          marginBottom: "50px"
        }}
      >
        <div
          style={{
            background: "#ffffff",
            padding: "28px",
            borderRadius: "18px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ fontSize: "26px", marginBottom: "16px",textAlign: "justify" }}>What you’ll love</h2>
          <ul style={{ paddingLeft: "18px" }}>
            {destination.highlights?.map((item) => (
              <li key={item} style={{ marginBottom: "10px", lineHeight: "1.6", textAlign:"justify" }}>
                 {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            background: "#ffffff",
            padding: "28px",
            borderRadius: "18px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ fontSize: "26px", marginBottom: "16px", textAlign: "justify" }}>Best time to visit</h2>
          <p style={{ color: "#4b4f63", lineHeight: "1.7", textAlign: "justify" }}>{destination.bestTime}</p>
          <h3 style={{ fontSize: "22px", marginTop: "20px", marginBottom: "12px", textAlign: "justify" }}>Quick travel tips</h3>
          <ul style={{ paddingLeft: "18px" }}>
            {destination.travelTips?.map((tip) => (
              <li key={tip} style={{ marginBottom: "10px", lineHeight: "1.6", textAlign: "justify" }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Top attractions</h2>
        <div style={{ display: "grid", gap: "18px" }}>
          {destination.topAttractions?.map((item) => (
            <div
              key={item}
              style={{
                padding: "18px 20px",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 12px 25px rgba(0,0,0,0.06)",
                border: "1px solid rgba(99,102,241,0.14)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "16px"
              }}
            >
              <p style={{ margin: 0, fontSize: "18px", fontWeight: 600, flex: 1 }}>{item}</p>
              <button
                style={smallButtonStyle}
                onClick={() => {
                  const el = document.getElementById(itineraryId);
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                See itinerary
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id={itineraryId} style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Sample itinerary</h2>
        <div style={{ display: "grid", gap: "18px" }}>
          {destination.itinerary?.map((day) => (
            <div
              key={day.day}
              style={{
                background: "#ffffff",
                padding: "18px 20px",
                borderRadius: "16px",
                boxShadow: "0 12px 25px rgba(0,0,0,0.06)",
                border: "1px solid rgba(99,102,241,0.14)"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "20px" }}>{day.day}</h3>
              <p style={{ margin: "8px 0 0", color: "#4b4f63" }}>{day.title}</p>
              <p style={{ margin: "6px 0 0", color: "#6b7280" }}>{day.details}</p>
              <button
                style={{
                  ...smallButtonStyle,
                  marginTop: "14px",
                  backgroundColor: "#10b981"
                }}
                onClick={() => navigate("/services/tour-packages")}
              >
                Plan a tour
              </button>
            </div>
          ))}
        </div>
      </section>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          style={{
            backgroundColor: "#4f46e5",
            color: "#fff",
            border: "none",
            padding: "14px 34px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: 600,
            transition: "transform 0.25s ease"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </main>
  );
};

export default DestinationDetail;
