import { useNavigate } from "react-router-dom";

 const blogs = [
  {
    id: 1,
    title: "Exploring Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60",
    description: "Discover the romantic charm of Paris and its historic streets."
  },
  {
    id: 2,
    title: "Tokyo Adventure",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=60",
    description: "Experience the perfect mix of tradition and technology."
  },
  {
  id: 3,
  title: "New York City Life",
  image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=60",
  description: "Explore iconic landmarks, Times Square lights, Central Park, and the vibrant lifestyle of New York City."
},
  {
    id: 4,
    title: "Bali Island Escape",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    description: "Relax on tropical beaches and explore beautiful temples."
  },
  {
    id: 5,
    title: "Swiss Alps Journey",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
    description: "Experience breathtaking mountain landscapes."
  },
  {
    id: 6,
    title: "Dubai Luxury Travel",
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=800&q=60",
    description: "Luxury shopping, desert safari, and modern architecture."
  },
  {
    id: 7,
    title: "Santorini Sunset",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    description: "Enjoy breathtaking sunsets on the Greek island."
  },
  {
    id: 8,
    title: "Maldives Paradise",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=60",
    description: "Crystal clear water and relaxing island experiences."
  },
];

const Blog = () => {

  const navigate = useNavigate();

  const handleReadMore = (id) => {
    navigate(`/blog/${id}`);
  };

  return (
    <div style={{ padding: "100px 60px" }}>

      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Travel Blog
      </h1>

      <p
        style={{
          textAlign: "center",
          maxWidth: "700px",
          margin: "auto",
          marginBottom: "60px",
          color: "#555"
        }}
      >
        Explore travel stories, destination guides, and unforgettable adventures
        from around the world. Discover amazing places and plan your next journey.
      </p>

      {/* Blog Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px"
        }}
      >
        {blogs.map((blog) => (
          <div
            key={blog.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 5px 18px rgba(0,0,0,0.12)",
              transition: "0.3s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 5px 18px rgba(0,0,0,0.12)";
            }}
          >

            <img
              src={blog.image}
              alt={blog.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "20px" }}>
              <h3 style={{ marginBottom: "10px" }}>{blog.title}</h3>

              <p style={{ color: "#555", fontSize: "15px" }}>
                {blog.description}
              </p>

              <button
                onClick={() => handleReadMore(blog.id)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  border: "none",
                  background: "#2563eb",
                  color: "#fff",
                  borderRadius: "6px",
                  cursor: "pointer",
                  transition: "0.3s"
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#1d4ed8";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#2563eb";
                }}
              >
                Read More
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Blog;