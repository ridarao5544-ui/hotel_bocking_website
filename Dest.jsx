import React, { useState } from "react";
import { Link } from "react-router-dom";



const DestinationPage = () => {
  
  const destinations = [
    {
      name: "Paris, France",
      rating: "8.7",
      reviews: "Fabulous · 6,654 reviews",
      location: "Chessy · 2.9 km from centre",
      description:
        "The capital of romance and culture, Paris is known for its breathtaking architecture, world-class cuisine, art museums, and the charming streets along the Seine River. Whether you’re visiting the Eiffel Tower, strolling through Montmartre, or exploring the Louvre, Paris offers unforgettable moments for every traveler.",
      budget: "€700–€1000 (3–4 days)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTzrpKS1x-h-NvERSp7kdvhtvrKYNZ0uAFi6Wgf9GKUK5nC1tl5REFO7n1gvdOcbrhZ3I&usqp=CAU",
      aos: "slide-left",
    },
    {
      name: "Bali, Indonesia",
      rating: "8.2",
      reviews: "Very good · 442 reviews",
      location: "Chessy · 2.8 km from centre",
      description:
        "Known as the Island of the Gods, Bali blends natural beauty, rich culture, and spiritual serenity. With lush rice terraces, ancient temples, and golden beaches, it’s a paradise for adventure lovers, honeymooners, and wellness travelers alike.",
      budget: "$700–$1000 (5–6 days)",
      img: "https://balidave.com/wp-content/uploads/2022/11/best-hotel-bali.jpeg",
      aos: "slide-right",
    },
    {
      name: "Maldives",
      rating: "9.9",
      reviews: "Exceptional · 390 reviews",
      location: "Chessy · 2.6 km from centre",
      description:
        "The Maldives is the definition of tropical luxury — 26 atolls scattered across the Indian Ocean, offering overwater villas, crystal-clear lagoons, and vibrant coral reefs. It’s a dream destination for couples, divers, and those seeking tranquility.",
      budget: "$1200–$1800 (3–4 days)",
      img: "https://www.andbeyond.com/wp-content/uploads/sites/5/maldives-six-senses-laamu4.jpg",
      aos: "slide-left",
    },
  ];

  // Optional (for search later)
  const [search, setSearch] = useState("");

  const filteredDestinations = destinations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="destination-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero1-section">
        <div className="hero1-overlay" data-aos="fade">
          <h1 data-aos="slide-left">I am traveling for</h1>
          <div className="filters">
            <button data-aos="slide-right">Purpose</button>
            <button data-aos="slide-left">Price</button>
            <button data-aos="slide-right">Region</button>
          </div>
        </div>
      </section>

      {/* ===== SEARCH BAR ===== */}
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

      {/* ===== DESTINATION SECTION ===== */}
      <section className="destinations">
        <h2 className="you">Your Destination</h2>
        <div className="destination-list">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((item, index) => (
              <div
                key={index}
                className="destination-item"
                data-aos={item.aos}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="destination-photo"
                />
                <div className="destination-info">
                  <div className="destination-header">
                    <h3>{item.name}</h3>
                    <span className="rating">{item.rating}</span>
                  </div>
                  <p className="reviews">{item.reviews}</p>
                  <p className="location">{item.location}</p>
                  <p className="description">{item.description}</p>
                  <div className="price-section">
                    <p className="Buget">{item.budget}</p>
                    <button className="price-btn">Show prices</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No destinations found 😕</p>
          )}
        </div>
      </section>

      {/* ===== EXPLORE MORE BUTTON ===== */}
      <div className="explore-section">
     <Link to="/destinations/all">
        <button className="explore-btn">Explore More</button>
        </Link>
      </div>
    </div>
  );
};

export default DestinationPage;
