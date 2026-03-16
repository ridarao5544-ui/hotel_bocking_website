import React from 'react'
import img0 from '../../assets/img0.png';
import { useState} from 'react';


function Roomcards() {
  const destinations = [
    {
      name: "Bali, Indonesia",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      img: "https://balidave.com/wp-content/uploads/2022/11/best-hotel-bali.jpeg",
      type: "featured",
    },
    {
      name: "Bhutan",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(7 Trips)",
      img: "https://d4g0cdul6yygp.cloudfront.net/uploads/2022/04/Bhutan-mountain-1-2-1280x640.jpg",
    },
    {
      name: "Sri Lanka",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(4 Trips)",
      img: "https://internationalbanker.com/wp-content/uploads/2025/09/port-of-colombo-sri-lanka.jpg",
    },
    {
      name: "France",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(2 Trips)",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
    {
      name: "Bali",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(3 Trips)",
      img: "https://balidave.com/wp-content/uploads/2022/11/best-hotel-bali.jpeg",
    },
    {
      name: "Maldives",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      name: "Thailand",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_l2NXCJB9PpNY1ohLJADqXLpvNjc8oLyTGw&s",
    },
    {
      name: "Italy",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjAbQ20wDpzbvZS8WtnVpC0230D4-nRkMTvw&s",
    },
    {
      name: "Spain",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://image.jimcdn.com/app/cms/image/transf/none/path/sa6549607c78f5c11/image/ic7eb6432b311105a/version/1585067309/best-places-to-visit-in-spain-ronda-copyright-sean-pavone-european-best-destinations.jpg",
    },
    {
      name: "China",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://cdn.britannica.com/89/179589-138-3EE27C94/Overview-Great-Wall-of-China.jpg?w=800&h=450&c=crop",
    },
    {
      name: "Germany",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://www.internationalcitizens.com/wp-content/uploads/2018/06/Berlin-Germany.jpg",
    },
    {
      name: "Dubai",
      rating: "⭐ 8.2",
      reviews: "Very good · 442 reviews",
      location: "📍 Ubud · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "💰 $700–$1000 (5–6 days)",
      trips: "(1 Trip)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsxhN8lUkhnmPPGkU1wXKdiCsTJKGLYXoL1Q&s",
    },
  ];
 
    const [search, setSearch] = useState("");
  
    const filteredDestinations = destinations.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  
  return (
    <>
  


     <div className="destination1-subpage">
     
      <section className="destination-hero-new">
        <div className="hero-content-left">
          <h2 data-aos="slide-left">
            Collect Memories, Not Things Explore the World
          </h2>
          <h2 data-aos="slide-right">
            Top Travel Destinations Around the Globe
          </h2>
        </div>
        <div className="hero-image-right">
          <img className='inner' data-aos="slide-right" src={img0} alt="Floating Island" />
        </div>
      </section>
      
  
<div style={{ position: "relative", zIndex: 999 }}>
  <div className="search-bar" style={{ textAlign: "center", margin: "20px" }}>
    <input
      type="text"
      placeholder="Search destination..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px 15px",
        width: "300px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />
  </div>
</div>


      {/* ===== DESTINATION CARDS ===== */}
      <section className="destination1-grid">
        {filteredDestinations.map((dest, index) => (
          <div key={index} className="destination-card-detailed">
            <img src={dest.img} alt={dest.name} className="destination-img" />
            <div className="destination-details">
              <div className="destination-header">
                <h2>{dest.name}</h2>
                <span className="rating">⭐ {dest.rating}</span>
              </div>
              <p className="reviews">{dest.reviews}</p>
              <p className="location">{dest.location}</p>
              <p className="description">{dest.description}</p>
              <p className="budget">{dest.budget}</p>
              <button className="book-btn">Show Prices</button>
            </div>
          </div>
        ))}
      </section>
    </div>
    </>
  );
}

export default Roomcards;