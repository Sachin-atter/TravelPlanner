import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const serviceData = {
  "flight-booking": {
    title: "Flight Booking",
    subtitle: "Fast, flexible flight reservations built for every traveler.",
    heroImage:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    description:
      "Find and book flights worldwide with competitive prices, flexible ticketing, and real-time updates.",
    highlights: [
      "Compare 500+ airlines",
      "Real-time pricing updates",
      "Flexible cancellation options",
      "Price alerts and fare tracking",
    ],
    howItWorks: [
      "Enter your trip details and travel dates.",
      "Compare flights from multiple airlines side-by-side.",
      "Select the best price and seat option for your needs.",
      "Manage bookings easily from your account.",
    ],
    booking: {
      formFields: [
        { name: "from", label: "From", type: "text", placeholder: "City or airport" },
        { name: "to", label: "To", type: "text", placeholder: "City or airport" },
        { name: "departure", label: "Departure", type: "date" },
        { name: "return", label: "Return (optional)", type: "date" },
        {
          name: "passengers",
          label: "Passengers",
          type: "number",
          min: 1,
          defaultValue: 1,
        },
      ],
      results: [
        {
          airline: "SkyWings",
          time: "08:30 - 12:05",
          duration: "3h 35m",
          price: "$249",
          details: "Non-stop",
          stops: "Non-stop",
          seatClass: "Economy",
          baggage: "1 carry-on",
        },
        {
          airline: "Azure Air",
          time: "14:15 - 18:50",
          duration: "3h 35m",
          price: "$229",
          details: "1 stop",
          stops: "1 stop",
          seatClass: "Premium Economy",
          baggage: "1 checked bag",
        },
        {
          airline: "GlobeJets",
          time: "19:00 - 23:50",
          duration: "4h 10m",
          price: "$199",
          details: "1 stop",
          stops: "1 stop",
          seatClass: "Basic Economy",
          baggage: "Carry-on only",
        },
      ],
    },
    faqs: [
      {
        q: "Can I change my flight later?",
        a: "Yes — most airlines allow changes with a fee. We show change policies during checkout.",
      },
      {
        q: "Do you support group bookings?",
        a: "Absolutely. Just contact our support team and we’ll guide you through the process.",
      },
    ],
  },
  "hotel-reservations": {
    title: "Hotel Reservations",
    subtitle: "Book the perfect stay for your trip — from boutique to five-star.",
    heroImage:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    description:
      "Discover and reserve hotels from budget to luxury accommodations with flexible cancellation and verified reviews.",
    highlights: [
      "1M+ properties worldwide",
      "Best price guarantee",
      "Free cancellation on most stays",
      "Exclusive member deals",
    ],
    howItWorks: [
      "Pick your location and travel dates.",
      "Filter by amenities, rating, and budget.",
      "Read guest reviews and compare room options.",
      "Confirm your booking instantly with secure payment.",
    ],
    booking: {
      formFields: [
        { name: "location", label: "Location", type: "text", placeholder: "City, hotel name, or address" },
        { name: "checkin", label: "Check-in", type: "date" },
        { name: "checkout", label: "Check-out", type: "date" },
        { name: "guests", label: "Guests", type: "number", min: 1, defaultValue: 1 },
      ],
      results: [
        {
          name: "Sunset Suites",
          rating: 4.7,
          price: "$129/night",
          features: ["Free Wi-Fi", "Breakfast included", "Pool access"],
        },
        {
          name: "City Center Hotel",
          rating: 4.3,
          price: "$99/night",
          features: ["Gym", "Free cancellation", "Near public transport"],
        },
        {
          name: "Luxury Plaza",
          rating: 4.9,
          price: "$199/night",
          features: ["Spa", "Rooftop bar", "Airport shuttle"],
        },
      ],
    },
    faqs: [
      {
        q: "Is breakfast included?",
        a: "Breakfast inclusions depend on the room type — it is clearly stated on the booking page.",
      },
      {
        q: "Can I request early check-in?",
        a: "Yes, most hotels offer it subject to availability. We can send a request on your behalf.",
      },
    ],
  },
  "tour-packages": {
    title: "Tour Packages",
    subtitle: "Curated experiences designed to make travel effortless and unforgettable.",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    description:
      "Explore curated tour packages designed to showcase the best destinations with expert guides and flexible itineraries.",
    highlights: [
      "Expert local guides",
      "All-inclusive pricing",
      "Group discounts",
      "Flexible itineraries",
    ],
    howItWorks: [
      "Browse tours by destination and type.",
      "Customize your itinerary with add-ons.",
      "Secure your spot with a deposit.",
      "Enjoy the tour with dedicated support.",
    ],
    booking: {
      formFields: [
        { name: "destination", label: "Destination", type: "text", placeholder: "City or region" },
        { name: "date", label: "Preferred date", type: "date" },
        { name: "party", label: "Party size", type: "number", min: 1, defaultValue: 2 },
      ],
      results: [
        {
          title: "Historic City Highlights",
          duration: "3 days",
          price: "$349 per person",
          details: "Includes guided tours, museum passes, and local meals.",
        },
        {
          title: "Island Adventure",
          duration: "5 days",
          price: "$549 per person",
          details: "Includes snorkeling, island hopping, and beachfront lodging.",
        },
        {
          title: "Cultural Immersion",
          duration: "4 days",
          price: "$419 per person",
          details: "Includes cooking classes, heritage site visits, and local guides.",
        },
      ],
    },
    faqs: [
      {
        q: "Can I join a tour at the last minute?",
        a: "Many tours accept last-minute bookings, but availability varies. It’s best to book early.",
      },
      {
        q: "Are meals included?",
        a: "Most packages include at least one meal per day — details are listed on each tour page.",
      },
    ],
  },
  "travel-insurance": {
    title: "Travel Insurance",
    subtitle: "Protect your trip and travel with confidence.",
    heroImage:
      "https://images.unsplash.com/photo-1502920917128-1aa500764b07?auto=format&fit=crop&w=1400&q=80",
    description:
      "Protect your trip with comprehensive travel insurance coverage for medical emergencies, cancellations, and baggage.",
    highlights: [
      "Medical expense coverage",
      "Trip cancellation protection",
      "Baggage loss coverage",
      "24/7 global assistance",
    ],
    howItWorks: [
      "Choose the coverage level that matches your trip.",
      "Enter your travel dates and destinations.",
      "Review policy details and purchase instantly.",
      "File claims easily with our online portal.",
    ],
    booking: {
      formFields: [
        { name: "tripType", label: "Trip type", type: "select", options: ["Leisure", "Business", "Adventure"], defaultValue: "Leisure" },
        { name: "travelers", label: "Number of travelers", type: "number", min: 1, defaultValue: 1 },
        { name: "duration", label: "Trip duration (days)", type: "number", min: 1, defaultValue: 7 },
      ],
      results: [
        {
          plan: "Essential",
          price: "$29",
          coverage: "Basic medical & cancellation",
        },
        {
          plan: "Plus",
          price: "$49",
          coverage: "Medical, cancellation, baggage & adventure sports",
        },
        {
          plan: "Premium",
          price: "$79",
          coverage: "Full coverage + VIP support",
        },
      ],
    },
    faqs: [
      {
        q: "Does it cover adventure sports?",
        a: "Some plans include adventure sports coverage; check the policy details to confirm.",
      },
      {
        q: "Can I add family members?",
        a: "Yes — most plans allow you to add family members under a single policy.",
      },
    ],
  },
  "coupon-packages": {
    title: "Coupon Packages",
    subtitle: "Unlock exclusive discounts across flights, hotels, and tours.",
    heroImage:
      "https://images.unsplash.com/photo-1549298916-8b0e9e4a7d66?auto=format&fit=crop&w=1400&q=80",
    description:
      "Exclusive discount coupons for travel services to help you save more on your next adventure.",
    highlights: [
      "Flight discounts",
      "Hotel deals",
      "Tour savings",
      "Bundle offers",
    ],
    howItWorks: [
      "Browse the latest coupon offers.",
      "Apply the code at checkout.",
      "Save instantly on your booking.",
      "Keep an eye on new offers each week.",
    ],
    coupons: [
      { code: "TRAVEL10", description: "10% off your next booking", expires: "2026-12-31" },
      { code: "HOTEL25", description: "$25 off hotel stays over $200", expires: "2026-08-31" },
      { code: "EARLYBIRD", description: "Save 15% on early bookings", expires: "2026-09-30" },
    ],
    faqs: [
      {
        q: "Do coupons expire?",
        a: "Yes — each coupon shows its expiration date. Use it before it expires.",
      },
      {
        q: "Can I stack coupons?",
        a: "Most coupons cannot be combined, but some promotional bundles do allow stacking.",
      },
    ],
  },
  "online-support": {
    title: "Online Support",
    subtitle: "24/7 assistance whenever and wherever you need it.",
    heroImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
    description:
      "Get help from our travel experts through live chat, phone, and email — anytime you need it.",
    highlights: [
      "Live chat support",
      "Email assistance",
      "Phone support",
      "Multilingual agents",
    ],
    howItWorks: [
      "Reach out via chat, call, or email.",
      "Share your issue with a support agent.",
      "Receive quick guidance or booking changes.",
      "Track your request with real-time updates.",
    ],
    booking: {
      formFields: [
        {
          name: "contactMethod",
          label: "Preferred contact",
          type: "select",
          options: ["Chat", "Phone", "Email"],
          defaultValue: "Chat",
        },
        { name: "issue", label: "Issue", type: "text", placeholder: "Briefly describe the problem" },
      ],
      results: [
        {
          title: "Chat now",
          details: "Connect with a support agent instantly.",
          message: "✅ A support agent will reach out shortly based on your selected contact method.",
          actionLabel: "Start Chat",
        },
      ],
    },
    faqs: [
      {
        q: "What are your support hours?",
        a: "Our support team is available 24/7, including holidays.",
      },
      {
        q: "Can you handle urgent booking changes?",
        a: "Yes — we offer expedited assistance for urgent travel changes.",
      },
    ],
  },
  "car-rentals": {
    title: "Car Rentals",
    subtitle: "Rent reliable vehicles at competitive rates worldwide.",
    heroImage:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80",
    description:
      "Reserve vehicles at competitive rates with flexible pick-up and drop-off options.",
    highlights: [
      "Multiple vehicle classes",
      "Flexible rental periods",
      "Insurance options",
      "One-way rentals available",
    ],
    howItWorks: [
      "Select your pick-up location and dates.",
      "Choose from a variety of vehicles.",
      "Complete booking with optional add-ons.",
      "Pick up your vehicle and hit the road.",
    ],
    booking: {
      formFields: [
        { name: "pickupLocation", label: "Pick-up Location", type: "text", placeholder: "Airport or city" },
        { name: "pickupDate", label: "Pick-up Date", type: "date" },
        { name: "dropoffDate", label: "Drop-off Date", type: "date" },
        {
          name: "carType",
          label: "Car type",
          type: "select",
          options: ["Economy", "Compact", "SUV", "Luxury"],
          defaultValue: "Economy",
        },
        { name: "driverAge", label: "Driver age", type: "number", min: 18, defaultValue: 30 },
      ],
      results: [
        {
          name: "Toyota Corolla",
          price: "$35/day",
          details: "Economy, 4 seats • Automatic",
          features: ["Unlimited mileage", "Free cancellation"],
          actionLabel: "Reserve",
        },
        {
          name: "Ford Escape",
          price: "$49/day",
          details: "SUV, 5 seats • AWD",
          features: ["GPS included", "Child seat available"],
          actionLabel: "Reserve",
        },
        {
          name: "BMW 5 Series",
          price: "$89/day",
          details: "Luxury, 5 seats • Automatic",
          features: ["Premium insurance", "Airport delivery"],
          actionLabel: "Reserve",
        },
      ],
    },
    faqs: [
      {
        q: "Is insurance included?",
        a: "Insurance options are available at checkout so you can choose coverage that fits your needs.",
      },
      {
        q: "Can I add an additional driver?",
        a: "Yes, additional drivers can be added during booking for a small fee.",
      },
    ],
  },
  "restaurant-reservations": {
    title: "Restaurant Reservations",
    subtitle: "Book top dining spots without the wait.",
    heroImage:
      "https://images.unsplash.com/photo-1529692236671-f1c525d2c003?auto=format&fit=crop&w=1400&q=80",
    description:
      "Book tables at top-rated restaurants with ease, from fine dining to cozy cafes.",
    highlights: [
      "Instant confirmations",
      "Special request support",
      "Curated restaurant selections",
      "Flexible cancellation",
    ],
    howItWorks: [
      "Search restaurants by location and cuisine.",
      "Select a time slot and confirm your reservation.",
      "Add special requests or dietary notes.",
      "Receive confirmation and reminders.",
    ],
    booking: {
      formFields: [
        { name: "location", label: "Location", type: "text", placeholder: "City or neighborhood" },
        { name: "date", label: "Date", type: "date" },
        { name: "time", label: "Time", type: "time" },
        { name: "partySize", label: "Party size", type: "number", min: 1, defaultValue: 2 },
      ],
      results: [
        {
          name: "The Seafood Grill",
          cuisine: "Seafood",
          priceRange: "$$$",
          availableSlots: ["7:00 PM", "8:30 PM", "9:45 PM"],
          details: "Ocean view seating, top rated",
          actionLabel: "Reserve Table",
        },
        {
          name: "Bistro Bella",
          cuisine: "Italian",
          priceRange: "$$",
          availableSlots: ["6:30 PM", "8:00 PM"],
          details: "Cozy ambiance, wine list included",
          actionLabel: "Reserve Table",
        },
        {
          name: "City Sky Terrace",
          cuisine: "Modern fusion",
          priceRange: "$$$",
          availableSlots: ["7:30 PM", "9:00 PM"],
          details: "Rooftop seating with skyline views",
          actionLabel: "Reserve Table",
        },
      ],
    },
    faqs: [
      {
        q: "Can I request a specific table?",
        a: "Table requests are sent to the restaurant but cannot be guaranteed.",
      },
      {
        q: "How do I modify my reservation?",
        a: "You can modify your reservation from your booking dashboard or contact support.",
      },
    ],
  },
  "activity-booking": {
    title: "Activity Booking",
    subtitle: "Discover and book amazing experiences around the world.",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    description:
      "Access thousands of curated experiences and tours, from adventure activities to cultural excursions.",
    highlights: [
      "Top-rated activities",
      "Easy booking",
      "Instant confirmations",
      "Local expert guides",
    ],
    howItWorks: [
      "Browse activities by destination.",
      "Select your preferred date and time.",
      "Book securely and get instant confirmation.",
      "Enjoy the experience with easy check-in.",
    ],
    booking: {
      formFields: [
        { name: "destination", label: "Destination", type: "text", placeholder: "City or region" },
        { name: "date", label: "Date", type: "date" },
        { name: "participants", label: "Participants", type: "number", min: 1, defaultValue: 2 },
        { name: "activityType", label: "Activity type", type: "select", options: ["Adventure", "Cultural", "Relaxation", "Family"], defaultValue: "Adventure" },
      ],
      results: [
        {
          title: "Sunset Kayak Tour",
          duration: "3 hours",
          price: "$79",
          details: "Small group tour with guide and gear included.",
          actionLabel: "Book Activity",
        },
        {
          title: "City Walking Food Tour",
          duration: "4 hours",
          price: "$59",
          details: "Taste local favorites with a culinary local guide.",
          actionLabel: "Book Activity",
        },
        {
          title: "Guided Mountain Hike",
          duration: "5 hours",
          price: "$99",
          details: "Includes snacks, water, and photo stops.",
          actionLabel: "Book Activity",
        },
      ],
    },
    faqs: [
      {
        q: "Can I cancel my activity?",
        a: "Cancellation policies vary; each activity listing shows the refund terms.",
      },
      {
        q: "Are activities suitable for families?",
        a: "Many activities are family-friendly; look for the family icon on listings.",
      },
    ],
  },
  "mobile-app": {
    title: "Mobile App",
    subtitle: "Manage your trip on the go with our travel companion app.",
    heroImage:
      "https://images.unsplash.com/photo-1523475496153-3d6cc9f52b05?auto=format&fit=crop&w=1400&q=80",
    description:
      "Stay in control of your travel plans with real-time updates, itinerary management, and exclusive app-only deals.",
    highlights: [
      "Itinerary management",
      "Instant price alerts",
      "Offline access",
      "Exclusive app discounts",
    ],
    howItWorks: [
      "Download the app and sign in.",
      "Sync your bookings instantly.",
      "Receive real-time travel alerts.",
      "Access exclusive mobile deals.",
    ],
    booking: {
      formFields: [
        { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
        { name: "platform", label: "Platform", type: "select", options: ["iOS", "Android"], defaultValue: "iOS" },
      ],
      results: [
        {
          title: "Download on the App Store",
          details: "Get our latest version with exclusive mobile only deals.",
          url: "https://www.apple.com/app-store/",
          action: "open",
          actionLabel: "Open App Store",
        },
        {
          title: "Get it on Google Play",
          details: "Install the app for fast booking and real-time alerts.",
          url: "https://play.google.com/store",
          action: "open",
          actionLabel: "Open Play Store",
        },
      ],
    },
    faqs: [
      {
        q: "Is the app free?",
        a: "Yes — the app is free to download and use.",
      },
      {
        q: "Does it work offline?",
        a: "You can access your saved itineraries even without an internet connection.",
      },
    ],
  },
  "travel-blog": {
    title: "Travel Blog",
    subtitle: "Inspiration, tips, and stories from around the world.",
    heroImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    description:
      "Get inspiration and travel tips from experts, plus insider guides to top destinations.",
    highlights: [
      "Destination guides",
      "Travel tips & hacks",
      "Local stories",
      "Weekly updates",
    ],
    howItWorks: [
      "Browse articles by destination or theme.",
      "Save favorites to read later.",
      "Share your favorite posts with friends.",
      "Subscribe for weekly updates.",
    ],
    booking: {
      formFields: [
        { name: "search", label: "Search articles", type: "text", placeholder: "e.g. Paris itinerary" },
        { name: "category", label: "Category", type: "select", options: ["Destination", "Tips", "Stories", "Guides"], defaultValue: "Destination" },
      ],
      results: [
        {
          title: "Top 10 Hidden Gems in Europe",
          details: "Discover lesser-known spots that locals love.",
          url: "https://example.com/blog/hidden-gems-europe",
          action: "open",
          actionLabel: "Read Article",
        },
        {
          title: "How to Pack Light for a 2-Week Trip",
          details: "Smart packing tips to travel stress-free.",
          url: "https://example.com/blog/pack-light",
          action: "open",
          actionLabel: "Read Article",
        },
        {
          title: "A Food Lover’s Guide to Tokyo",
          details: "Must-try bites and where to find them.",
          url: "https://example.com/blog/tokyo-food-guide",
          action: "open",
          actionLabel: "Read Article",
        },
      ],
    },
    faqs: [
      {
        q: "Can I contribute a story?",
        a: "Yes — we welcome guest submissions. Reach out via our contact page.",
      },
      {
        q: "How often is new content posted?",
        a: "We publish new articles every week.",
      },
    ],
  },
  "24-7-support": {
    title: "24/7 Support",
    subtitle: "Multilingual travel support whenever you need it.",
    heroImage:
      "https://images.unsplash.com/photo-1612260012644-8935df2feae8?auto=format&fit=crop&w=1400&q=80",
    description:
      "Our multicultural team is available around the clock to help you manage changes, solve issues, and stay on track.",
    highlights: [
      "Live chat support",
      "Phone assistance",
      "Email response within 1 hour",
      "Multilingual agents",
    ],
    howItWorks: [
      "Reach out via chat, call, or email.",
      "Share your issue with a support agent.",
      "Receive a personalized solution.",
      "Track your request in real time.",
    ],
    booking: {
      formFields: [
        {
          name: "issueType",
          label: "Issue type",
          type: "select",
          options: ["Booking change", "Refund request", "General question", "Technical issue"],
          defaultValue: "Booking change",
        },
        { name: "preferredContact", label: "Preferred contact method", type: "select", options: ["Email", "Phone", "Chat"], defaultValue: "Email" },
        { name: "details", label: "Details", type: "textarea", placeholder: "Describe your issue" },
      ],
      results: [
        {
          title: "Support request received",
          details: "Our team will reach out within 30 minutes.",
          message: "✅ Your support request is in progress. We will contact you shortly.",
          actionLabel: "Confirm",
        },
      ],
    },
    faqs: [
      {
        q: "What languages do you support?",
        a: "We support English, Spanish, French, German, and more.",
      },
      {
        q: "Can I escalate my request?",
        a: "Yes — ask to speak with a supervisor anytime.",
      },
    ],
  },
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = serviceData[serviceId];

  const [formValues, setFormValues] = useState({});
  const [searchResults, setSearchResults] = useState([]);
  const [copiedCode, setCopiedCode] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const shareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const relatedServiceIds = Object.keys(serviceData).filter((id) => id !== serviceId).slice(0, 3);

  const buttonStyle = {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "1px solid rgba(79, 70, 229, 0.22)",
    backgroundColor: "rgba(79, 70, 229, 0.08)",
    color: "#1f2937",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s ease, transform 0.2s ease",
  };

  const handleResultAction = (result) => {
    // Support optional deep links or scripts
    if (result.action === "open" && result.url) {
      window.open(result.url, "_blank");
      return;
    }

    const summary = [
      `Service: ${service?.title ?? "Service"}`,
      result.title ? `Option: ${result.title}` : null,
      result.name ? `Option: ${result.name}` : null,
      result.details ? `Details: ${result.details}` : null,
      ...Object.entries(formValues || {}).map(([key, val]) => `${key}: ${val}`),
    ]
      .filter(Boolean)
      .join("\n");

    alert(result.message || `✅ Booking confirmed!\n\n${summary}`);
  };

  useEffect(() => {
    // Reset state whenever the service changes
    setCopiedCode("");
    setSearchResults([]);

    if (service?.booking?.formFields) {
      const initial = {};
      service.booking.formFields.forEach((field) => {
        initial[field.name] = field.defaultValue ?? "";
      });
      setFormValues(initial);
    } else {
      setFormValues({});
    }
  }, [serviceId]);

  if (!service) {
    return (
      <main style={{ padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "16px" }}>Service not found</h1>
        <p style={{ marginBottom: "32px" }}>
          The service you are looking for does not exist. Please go back to the services page and choose a valid option.
        </p>
        <button
          style={{
            backgroundColor: "#6a6cf8",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={() => navigate("/services")}
        >
          Back to Services
        </button>
      </main>
    );
  }

  return (
    <main style={{ padding: "80px 20px", maxWidth: "960px", margin: "0 auto" }}>
      <header style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "44px", marginBottom: "14px" }}>{service.title}</h1>
        <p style={{ fontSize: "18px", color: "#4b4f63", marginBottom: "12px" }}>
          {service.subtitle}
        </p>
        <p style={{ maxWidth: "760px", margin: "0 auto", color: "#5b5f71" }}>
          {service.description}
        </p>
      </header>

      {service.heroImage && (
        <>
          <div
            style={{
              margin: "0 auto 45px",
              maxWidth: "920px",
              borderRadius: "18px",
              overflow: "hidden",
              boxShadow: "0 18px 45px rgba(0,0,0,0.12)",
            }}
          >
            <img
              src={service.heroImage}
              alt={service.title}
              style={{ width: "100%", height: "auto", display: "block" }}
              onError={(e) => {
                if (e.target) {
                  e.target.src = "https://picsum.photos/1200/600?random=56";
                }
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "40px",
            }}
          >
            <button
              onClick={() => scrollToSection("booking")}
              style={buttonStyle}
            >
              📅 Book now
            </button>
            <button
              onClick={() => scrollToSection("faqs")}
              style={buttonStyle}
            >
              ❓ FAQs
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              style={buttonStyle}
            >
              ⭐ Reviews
            </button>
            <button
              onClick={shareLink}
              style={buttonStyle}
            >
              {copiedLink ? "Link copied ✅" : "Share this service"}
            </button>
          </div>
        </>
      )}

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          marginBottom: "50px",
        }}
      >
        <div style={{ background: "#ffffff", padding: "28px", borderRadius: "18px", boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "16px", textAlign: "justify" }}>What you’ll get</h2>
          <ul style={{ paddingLeft: "18px" }}>
            {service.highlights.map((item) => (
              <li key={item} style={{ marginBottom: "10px", lineHeight: "1.6", textAlign: "justify" }}>
                 {item}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: "#ffffff", padding: "28px", borderRadius: "18px", boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "16px", textAlign: "justify" }}>How it works</h2>
          <ol style={{ paddingLeft: "18px", lineHeight: "1.7" }}>
            {service.howItWorks.map((item) => (
               <li key={item} style={{ marginBottom: "10px", lineHeight: "1.6", textAlign: "justify" }}>
                 {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.booking && (
        <section id="booking" style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Book now</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchResults(service.booking.results ?? []);
            }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "18px",
              marginBottom: "24px",
            }}
          >
            {service.booking.formFields.map((field) => (
              <div key={field.name} style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 600, marginBottom: "6px" }}>{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    value={formValues[field.name] ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    placeholder={field.placeholder ?? ""}
                    style={{ padding: "10px", borderRadius: "10px", border: "1px solid #cbd5e1" }}
                  />
                ) : field.type === "select" ? (
                  <select
                    value={formValues[field.name] ?? field.defaultValue ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    style={{ padding: "10px", borderRadius: "10px", border: "1px solid #cbd5e1" }}
                  >
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    value={formValues[field.name] ?? field.defaultValue ?? ""}
                    min={field.min}
                    placeholder={field.placeholder ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    style={{ padding: "10px", borderRadius: "10px", border: "1px solid #cbd5e1" }}
                  />
                )}
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px 0",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#4f46e5",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                Search
              </button>
            </div>
          </form>

          {searchResults.length > 0 && (
            <div style={{ display: "grid", gap: "18px" }}>
              {searchResults.map((result, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#ffffff",
                    padding: "18px 20px",
                    borderRadius: "16px",
                    boxShadow: "0 12px 25px rgba(0,0,0,0.06)",
                    border: "1px solid rgba(99,102,241,0.14)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "20px" }}>
                        {result.title || result.airline || result.plan || result.name}
                      </h3>
                      <p style={{ margin: "6px 0", color: "#4b4f63" }}>
                        {[
                          result.details,
                          result.duration,
                          result.coverage,
                          result.cuisine,
                          result.priceRange,
                          result.stops,
                          result.seatClass,
                          result.baggage,
                          result.availableSlots?.join(", "),
                          result.features?.join(", "),
                        ]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "18px" }}>
                        {result.price || result.pricePerDay || result.priceRange}
                      </p>
                      <p style={{ margin: "6px 0 0", color: "#6b7280" }}>
                        {result.time || result.duration || (result.rating ? `⭐ ${result.rating}` : "")}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleResultAction(result)}
                    style={{
                      marginTop: "14px",
                      backgroundColor: "#2563eb",
                      color: "#fff",
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "10px",
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "background 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
                  >
                    {result.actionLabel || "Book Now"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {service.coupons?.length > 0 && (
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Available Coupons</h2>
          <div style={{ display: "grid", gap: "18px" }}>
            {service.coupons.map((coupon) => (
              <div
                key={coupon.code}
                style={{
                  background: "#ffffff",
                  padding: "18px 20px",
                  borderRadius: "16px",
                  boxShadow: "0 12px 25px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(99,102,241,0.14)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <p style={{ margin: 0, fontWeight: 700 }}>{coupon.code}</p>
                  <p style={{ margin: "6px 0", color: "#4b4f63" }}>{coupon.description}</p>
                  <p style={{ margin: 0, color: "#6b7280", fontSize: "13px" }}>
                    Expires {coupon.expires}
                  </p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(coupon.code);
                    setCopiedCode(coupon.code);
                    setTimeout(() => setCopiedCode(""), 2200);
                  }}
                  style={{
                    backgroundColor: "#4f46e5",
                    color: "#fff",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "10px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {copiedCode === coupon.code ? "Copied!" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="reviews" style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>What travelers are saying</h2>
        <div style={{ display: "grid", gap: "18px" }}>
          {(service.reviews ?? [
            {
              name: "Alex M.",
              rating: 5,
              date: "Feb 2025",
              comment: "Fast booking and great support. Saved me time on a last-minute trip!",
            },
            {
              name: "Sofia R.",
              rating: 4,
              date: "Jan 2025",
              comment: "Easy to compare options, and the price alerts helped me save money.",
            },
            {
              name: "Raj K.",
              rating: 5,
              date: "Dec 2024",
              comment: "Excellent travel insurance coverage. The claims process was smooth.",
            },
          ]).slice(0, 3).map((review) => (
            <div
              key={`${review.name}-${review.date}`}
              style={{
                background: "#ffffff",
                padding: "18px 22px",
                borderRadius: "16px",
                boxShadow: "0 12px 25px rgba(0,0,0,0.06)",
                border: "1px solid rgba(99,102,241,0.18)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ margin: 0, fontWeight: 700 }}>{review.name}</p>
                <p style={{ margin: 0, color: "#6b7280", fontSize: "13px" }}>{review.date}</p>
              </div>
              <div style={{ margin: "8px 0", fontSize: "14px", color: "#1f2937" }}>
                {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
              </div>
              <p style={{ margin: 0, color: "#4b4f63" }}>{review.comment}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "22px", textAlign: "center" }}>
          <button
            onClick={() => alert("Thanks for your interest! Review submission is coming soon.")}
            style={{
              backgroundColor: "#1e3a8a",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Leave a review
          </button>
        </div>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Explore related services</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", textAlign: "center", justifyContent: "center" }}>
          {relatedServiceIds.map((relatedId) => (
            <button
              key={relatedId}
              onClick={() => navigate(`/services/${relatedId}`)}
              style={{
                padding: "12px 18px",
                borderRadius: "10px",
                border: "1px solid rgba(79, 70, 229, 0.22)",
                backgroundColor: "rgba(79, 70, 229, 0.08)",
                color: "#1f2937",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {serviceData[relatedId].title}
            </button>
          ))}
        </div>
      </section>

      <section id="faqs" style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Frequently asked questions</h2>
        <div style={{ display: "grid", gap: "12px" }}>
          {service.faqs.map((faq, idx) => (
            <div
              key={faq.q}
              style={{
                background: "#ffffff",
                borderRadius: "16px",
                border: "1px solid rgba(148, 163, 184, 0.3)",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "16px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#1f2937",
                }}
              >
                <span>{faq.q}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && (
                <div style={{ padding: "0 18px 18px", color: "#4b4f63" }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {service.contactForm?.fields?.length > 0 && (
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "18px" }}>Contact Support</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Support request submitted! We'll reach out soon.");
            }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "18px",
            }}
          >
            {service.contactForm.fields.map((field) => (
              <div key={field.name} style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 600, marginBottom: "6px" }}>{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    placeholder={field.placeholder ?? ""}
                    style={{ padding: "10px", borderRadius: "10px", border: "1px solid #cbd5e1" }}
                  />
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.placeholder ?? ""}
                    style={{ padding: "10px", borderRadius: "10px", border: "1px solid #cbd5e1" }}
                  />
                )}
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px 0",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#4f46e5",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                Send Request
              </button>
            </div>
          </form>
        </section>
      )}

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
            transition: "transform 0.25s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          onClick={() => navigate("/services")}
        >
          Back to Services
        </button>
      </div>
    </main>
  );
};

export default ServiceDetail;
