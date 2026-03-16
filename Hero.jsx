import React from "react";
import { Link } from "react-router-dom";
import img3 from '../../assets/img3.jpeg';
import img4 from '../../assets/img4.jpeg';
import img5 from '../../assets/img5.jpeg';
import img6 from '../../assets/img6.jpeg';
import img7 from '../../assets/img7.jpeg';
import img8 from '../../assets/img8.jpeg';


const Hero = () => {

  return (
    <>
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content" data-aos="zoom-in">
          <h1>Discover Your Perfect Stay</h1>
          <p>Find the best hotels and resorts across the world.</p>
          <Link to="/hotels">
          <button className="hero-btn">Find Hotels</button>
          </Link>
        </div>
      </div>
    </section>
     {/* //main section */}
       <div className="head">
        <h1 >More than 200 destination is waiting</h1>
       <h2>Discover curated collections, inspirational photos and curated stays — pick your next adventure below.</h2>  
       </div>
<section className="hero-section">
    <div className="main" >
      <div className="card" data-aos="fade-up"><img src={img3} alt="Hotel 3" /></div>
          <div className="card" data-aos="fade-up"><img src={img4} alt="Hotel 4" /></div>
          <div className="card" data-aos="fade-up"><img src={img5} alt="Hotel 5" /></div>
          <div className="card" data-aos="fade-up"><img src={img6} alt="Hotel 6" /></div>
          <div className="card" data-aos="fade-up"><img src={img7} alt="Hotel 7" /></div>
          <div className="card" data-aos="fade-up"><img src={img8} alt="Hotel 8" /></div>
       
    
    </div>
    <Link to="/destinations/all">
  <button className="see">See More</button>
</Link>
    </section>

    </>
  
  );
};

export default Hero;