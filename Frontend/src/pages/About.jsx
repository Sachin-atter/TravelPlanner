import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {FaHandsHelping,FaLightbulb,FaGlobeAsia,FaUsers,FaShieldAlt,FaHeart,FaLeaf,FaRoute,} from "react-icons/fa";

const About = () => {
  const navigate = useNavigate();
  const [showMission, setShowMission] = useState(false);
const [showVision, setShowVision] = useState(false);
const [showMore, setShowMore] = useState(false);


  const iconHover = (e, active) => {
    e.target.style.transform = active
      ? "translateY(-5px) rotate(10deg) scale(1.2)"
      : "translateY(0) rotate(0) scale(1)";
    e.target.style.transition = "transform 0.4s ease";
  };

  const stats = [
    { number: "1M+", label: "Happy Travelers" },
    { number: "125+", label: "Destinations" },
    { number: "20K+", label: "Hotels & Resorts" },
    { number: "5+", label: "Years Experience" }
  ];

  const team = [
    { name: "John Anderson", role: "Founder & CEO", icon: "👨‍💼" },
    { name: "Sarah Mitchell", role: "Head of Operations", icon: "👩‍💼" },
    { name: "Edward Blackwood", role: "CTO and chairman", icon: "👨‍💻" },
    { name: "Emma Rodriguez", role: "Customer Care Lead", icon: "👩‍🔧" }
  ];

  const values = [
    { title: "Integrity", description: "We believe in honest and transparent dealings with our customers.", color: "#dbeafe",animation: "moveUp 0.5s ease", onMouseEnter: (e) => e.target.style.animation = "moveUp 0.5s ease", onMouseLeave: (e) => e.target.style.animation = "none" },
    { title: "Innovation", description: "Constantly improving our services with cutting-edge technology.", color: "#e0f2fe" },
    { title: "Excellence", description: "Committed to delivering the highest quality travel experiences.", color: "#fce7f3" },
    { title: "Community", description: "Building a global community of passionate travelers and explorers.", color: "#ecfdf5" }
  ];

  return (
    <main style={{ fontFamily: "Poppins, sans-serif", backgroundColor: "#f7f8fa" }}>
      
      {/* Hero Section */}
      <section
  style={{
    padding: "120px 60px",
    backgroundImage:
      "linear-gradient(rgba(0, 20, 40, 0.65), rgba(0, 20, 40, 0.65)), url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    textAlign: "center",
    color: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "70vh",
    fontFamily: "Poppins, sans-serif",
  }}
>
  <div
    style={{
      maxWidth: "850px",
      animation: "fadeIn 1.5s ease-in-out",
    }}
  >
    <h1
      style={{
        fontSize: "56px",
        fontWeight: "800",
        marginBottom: "20px",
        letterSpacing: "1px",
        color: "#ffffff",
        textShadow: "0 4px 10px rgba(0,0,0,0.3)",
      }}
    >
      About TravelPlanner
    </h1>

    <p
      style={{
        fontSize: "20px",
        color: "#ffffff",
        lineHeight: "1.8",
        marginBottom: "10px",
        textShadow: "0 2px 8px rgba(0,0,0,0.4)",
        textAlign: "justify",
      }}
    >
     At TravelPlanner, we turn travel inspiration into memorable adventures through smart and personalized planning. Our platform, supported by trusted partners and passionate travelers, aims to make travel easier, more affordable, and more meaningful for everyone.
    </p>
  </div>
</section>


    {/* Stats Section */}
<section
  style={{
    padding: "80px 60px",
    background: "linear-gradient(135deg, #eef2ff, #e0f2fe)",
  }}
>
  {/* Main Heading */}
  <h2
    style={{
      fontSize: "36px",
      fontWeight: "700",
      color: "#1e3a8a",
      textAlign: "center",
      marginBottom: "10px",
    }}
  >
    Our Impact
  </h2>

  {/* Subheading */}
  <p
    style={{
      textAlign: "center",
      color: "#475569",
      fontSize: "18px",
      marginBottom: "60px",
      maxWidth: "700px",
      marginLeft: "auto",
      marginRight: "auto",
      lineHeight: "1.6",
    }}
  >
    Over the years, TravelPlanner has helped thousands of explorers find new destinations, 
    connect with cultures, and create unforgettable memories. Here’s a glimpse of what we’ve achieved together.
  </p>

  {/* Stats Cards */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "40px",
      maxWidth: "1000px",
      margin: "0 auto",
    }}
  >
    {[
      { number: "125+", label: "Destinations", title: "Global Reach" },
      { number: "20K+", label: "Happy Travelers", title: "Satisfied Users" },
      { number: "1M+", label: "Bookings", title: "Successful Plans" },
      { number: "50+", label: "Partners", title: "Trusted Collaborations" },
    ].map((s, i) => (
      <div
        key={i}
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          padding: "30px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
          textAlign: "center",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.08)";
        }}
      >
        {/* Card Title */}
        <h3
          style={{
            color: "#1e3a8a",
            fontWeight: "600",
            fontSize: "20px",
            marginBottom: "10px",
          }}
        >
          {s.title}
        </h3>

        {/* Stat Number */}
        <p
          style={{
            fontSize: "44px",
            fontWeight: "700",
            color: "#2563eb",
            marginBottom: "5px",
          }}
        >
          {s.number}
        </p>

        {/* Stat Label */}
        <p
          style={{
            color: "#334155",
            fontSize: "17px",
            lineHeight: "1.6",
          }}
        >
          {s.label}
        </p>
      </div>
    ))}
  </div>
</section>
{/* Story Section */}

<section
  style={{
    padding: "90px 60px",
    background: "linear-gradient(135deg,#1e293b,#334155)"
  }}
>
  <div
    style={{
      maxWidth: "1200px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(420px,1fr))",
      gap: "40px",
      alignItems: "center"
    }}
  >

   {/* TEXT CARD */}

<div
  style={{
    background: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    transition: "0.3s",
    textAlign: "justify",
    lineHeight: "1.8"
  }}
  onMouseEnter={(e)=>{
    e.currentTarget.style.transform="translateY(-6px)";
  }}
  onMouseLeave={(e)=>{
    e.currentTarget.style.transform="translateY(0)";
  }}
>

  <h2
    style={{
      fontSize: "32px",
      fontWeight: "700",
      color: "#1e293b",
      marginBottom: "10px",
      textAlign: "center"
    }}
  >
    Our Story
  </h2>

  <h3
    style={{
      fontSize: "22px",
      color: "#2563eb",
      marginBottom: "18px",
      textAlign: "center"
    }}
  >
    The Journey Behind TravelPlanner
  </h3>

  {/* SUMMARY CONTENT */}

  <p>
    TravelPlanner started with a simple mission — to make travel planning
    easier for everyone. Founded in 2021, the platform helps travelers
    discover destinations, organize trips, and explore the world without
    complicated planning.
  </p>

  {/* HIDDEN CONTENT */}

  {showMore && (
    <>
      <p>
        Instead of searching multiple websites for destinations, hotels,
        and travel experiences, TravelPlanner brings everything together
        in one place. Our platform helps travelers plan their journeys
        efficiently while discovering unique destinations.
      </p>

      <p>
        Today, TravelPlanner connects travelers to more than 125
        destinations worldwide, offering curated travel experiences,
        destination guides, and personalized planning tools designed to
        make every journey seamless and memorable.
      </p>
    </>
  )}

  {/* BUTTON */}

  <div style={{ textAlign: "center", marginTop: "25px" }}>
    <button
      onClick={() => setShowMore(!showMore)}
      style={{
        padding: "12px 28px",
        border: "none",
        background: "#2563eb",
        color: "#202022",
        borderRadius: "6px",
        fontSize: "20px",
        fontWeight: "500",
        cursor: "pointer",
        transition: "0.3s"
      }}
      onMouseEnter={(e)=>{
        e.target.style.background="#1d4ed8";
        e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
      }}
      onMouseLeave={(e)=>{
        e.target.style.background="#2563eb";
        e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
      }}
    >
      {showMore ? "Show Less" : "Read More"}
    </button>
  </div>

    </div>


    {/* IMAGE CARD */}

    <div
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        transition: "0.3s"
      }}
      onMouseEnter={(e)=>{
        e.currentTarget.style.transform="translateY(-6px)";
      }}
      onMouseLeave={(e)=>{
        e.currentTarget.style.transform="translateY(0)";
      }}
    >

      <img
        src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=60"
        alt="Travel adventure"
        loading="lazy"
        style={{
          width: "100%",
          height: "620px",
          objectFit: "cover"
        }}
      />

    </div>

  </div>
</section>
   
{/* Values Section */}
<section
  style={{
    padding: "80px 60px",
    background: "linear-gradient(120deg, #9b9fa5, #b9dbee)",
  }}
>
  <h2
    style={{
      fontSize: "36px",
      fontWeight: "700",
      color: "#0d0e47",
      textAlign: "center",
      marginBottom: "60px",
    }}
  >
    Our Core Values
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >
    {[
      {
        icon: <FaHandsHelping size={50} color="#f1f1f8" />,
        title: "Commitment & Trust",
        description:
          "We build trust with our travelers through honesty, reliability, and consistent dedication in every service we provide.",
      },
      {
        icon: <FaLightbulb size={50} color="#f1f1f8" />,
        title: "Innovation",
        description:
          "We continuously innovate to simplify travel planning with smarter tools and creative digital solutions.",
      },
      {
        icon: <FaUsers size={50} color="#f1f1f8" />,
        title: "Teamwork",
        description:
          "Our strength lies in collaboration and mutual respect, working together to achieve better travel experiences.",
      },
      {
        icon: <FaShieldAlt size={50} color="#f1f1f8" />,
        title: "Integrity",
        description:
          "We stay transparent, fair, and ethical in everything we do — because travelers deserve complete trust.",
      },
      {
        icon: <FaGlobeAsia size={50} color="#f1f1f8" />,
        title: "Global Vision",
        description:
          "We aim to connect travelers with destinations around the world, promoting culture, exploration, and connection.",
      },
      {
        icon: <FaHeart size={50} color="#f1f1f8" />,
        title: "Customer Focus",
        description:
          "Our users are at the heart of everything — we design every journey to be easy, personal, and unforgettable.",
      },
      {
        icon: <FaLeaf size={50} color="#f1f1f8" />,
        title: "Sustainability",
        description:
          "We promote eco-friendly travel choices to protect nature, preserve beauty, and support sustainable tourism.",
      },
      {
        icon: <FaRoute size={50} color="#f1f1f8" />,
        title: "Adventure Spirit",
        description:
          "We encourage every traveler to explore freely, seek new horizons, and make memories that last forever.",
      },
    ].map((v, i) => (
      <div
        key={i}
        style={{
          backgroundColor: "#0f004e",
          padding: "35px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
          cursor: "pointer",
          textAlign: "center",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
        }}
      >
        <div style={{ marginBottom: "20px" }}>{v.icon}</div>
        <h3
          style={{
            color: "#ffffff",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          {v.title}
        </h3>
        <p
          style={{
            color: "#ffffff",
            lineHeight: "1.7",
          }}
        >
          {v.description}
        </p>
      </div>
    ))}
  </div>

</section>


   {/* Team Section */}
<section
  style={{
    padding: "80px 60px",
    background: "linear-gradient(135deg, #11154e, #2a355a)",
  }}
>
  <h2
    style={{
      fontSize: "36px",
      fontWeight: "700",
      color: "#e8eaf0",
      textAlign: "center",
      marginBottom: "60px",
    }}
  >
    Meet Our Leadership Team
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "40px",
      maxWidth: "1000px",
      margin: "0 auto",
    }}
  >
    {/* Team Members */}
    {[
      {
        name: "Sachin Atter",
        role: "CEO & Founder",
        img: "/team1.jpeg",
       
      },
      {
        name: "Ajay Kumar",
        role: "Chief Operating Officer",
        img: "/ajay.jpeg",
      },
      {
        name: "David Miller",
        role: "Head of Technology",
        img:  "/images.jpg",
      },
      {
        name: "MS Dhoni",
        role: "Marketing Director",
        img: "/msd.jpg",
      },
    ].map((t, i) => (
      <div
        key={i}
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "30px 20px",
          textAlign: "center",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          transition: "transform 0.4s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
      >
        {/* Profile Image */}
        <img
          src={t.img}
          alt={t.name}
          style={{
            width: "100%",
            height: "220px",
            objectFit: "cover",
            borderRadius: "12px",
            marginBottom: "15px",
          }}
        />
        <h3
          style={{
            color: "#1e3a8a",
            fontWeight: "600",
            marginBottom: "5px",
          }}
        >
          {t.name}
        </h3>
        <p style={{ color: "#243347", fontSize: "15px" }}>{t.role}</p>
      </div>
    ))}
  </div>
</section>

     {/* Mission & Vision */}
     <section
  style={{
    padding: "80px 60px",
    background: "linear-gradient(120deg, #ceebde, #9dbead)",
  }}
>
  <div
    style={{
      maxWidth: "1100px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
      gap: "40px",
    }}
    
  >
    {/* Mission Card */}
    <div
      style={{
        background: "#ffffff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
        transition: "all 0.4s ease",
      }}
    >
      <h2
        style={{
          color: "#0c2b22",
          fontWeight: "700",
          marginBottom: "15px",
          fontSize: "30px",
        }}
      >
        Our Mission
      </h2>

      {!showMission ? (
        <p style={{ color: "#0b2f33", lineHeight: "1.8" }}>
          Our mission is to make travel simple, enjoyable, and accessible
          for everyone through smart travel planning tools.
        </p>
      ) : (
        <p
          style={{
            color: "#0b2f33",
            lineHeight: "1.8",
            textAlign: "justify",
          }}
        >
          At TravelPlanner, our mission is to make travel planning simple, reliable, and
           enjoyable for everyone. We believe that every journey should be exciting from the very
            beginning, and the process of planning a trip should never feel complicated or stressful.
             Our goal is to provide travelers with smart tools, trusted information, and seamless booking
              options that help them organize their trips with confidence and ease.Through our platform,
               we connect travelers with a wide range of destinations, accommodations, and travel
                experiences across the globe. Whether someone is planning a relaxing vacation,
                 an adventurous getaway, or a cultural exploration, we strive to provide the guidance 
                 and resources needed to make every journey meaningful. We carefully work with trusted 
                 partners and service providers to ensure that travelers receive reliable services
                  and memorable experiences.


        </p>
      )}

      <button
        onClick={() => setShowMission(!showMission)}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#0c2b22",
          color: "#141414",
          cursor: "pointer",
          fontWeight: "600",
          transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-4px)";
            e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
             e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
            e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
          }}
    
        
      >
        {showMission ? "Show Less" : "Read More"}
      </button>
    </div>

    {/* Vision Card */}
    <div
      style={{
        background: "#ffffff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
        transition: "all 0.4s ease",
      }}
    >
      <h2
        style={{
          color: "#0c2b22",
          fontWeight: "700",
          marginBottom: "15px",
          fontSize: "30px",
        }}
      >
        Our Vision
      </h2>

      {!showVision ? (
        <p style={{ color: "#0b2f33", lineHeight: "1.8" }}>
          Our vision is to become a trusted global travel platform that
          helps people discover and explore the world confidently.
        </p>
      ) : (
        <p
          style={{
            color: "#0b2f33",
            lineHeight: "1.8",
            textAlign: "justify",
          }}
        >
         Our vision is to become one of the most trusted and innovative travel planning platforms
          in the world. We aim to transform how people discover, organize, and experience travel
           by building a digital environment where planning a trip is effortless, personalized,
            and enjoyable. By combining technology with creativity and passion for travel, we want
             to redefine the way people explore the world.We imagine a future where travelers can
              easily access personalized recommendations, discover hidden destinations, and build 
              customized travel plans that match their interests and preferences. Through the use of
               advanced tools, data insights, and user-focused design, TravelPlanner strives to create
                a platform that understands the needs of every traveler and delivers tailored experiences.
               
      </p>
      )}
    

     <button
  onClick={() => setShowVision(!showVision)}
  style={{
    marginTop: "15px",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#0c2b22",
    color: "#1a1919",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-4px)";
            e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
             e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg   
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
            e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
          }}
>
  {showVision ? "Show Less" : "Read More"}
</button>
</div>
</div>
</section>
    {/* CTA */}
<section
  style={{
    padding: "100px 60px",
    background: "linear-gradient(120deg, #a2a1aa, #0c0638)",
    textAlign: "center",
    color: "#0f2e1f",
  }}
>
  <h2
    style={{
      fontSize: "42px",
      fontWeight: "800",
      marginBottom: "20px",
      color: "#050f2e",
    }}
  >
    Ready to Start Your Journey?
  </h2>

  <p
    style={{
      fontSize: "18px",
      maxWidth: "600px",
      margin: "0 auto 40px",
      color: "#110735",
      lineHeight: "1.7",
    }}
  >
    Join millions of travelers who’ve discovered amazing destinations with
    <span style={{ fontWeight: "600", color: "#07072e" }}> TravelPlanner</span>.
    Your next adventure awaits — plan smarter, travel happier!
  </p>

 <button
  className="cta-button"
  onClick={() => navigate("/destinations")}
  style={{
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    color: "#181717",
    border: "none",
    padding: "14px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(37,99,235,0.4)",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-4px)";
    e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
    e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
   e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
  }}
>
  Explore Destinations
</button>

</section>
</main>
  );
};

export default About;
