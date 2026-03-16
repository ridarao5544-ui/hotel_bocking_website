import React from "react";
import { Link } from "react-router-dom";


const HotelPage = () => {
  return (
<>

   <div className="hotel-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero2-section">
        <div className="overlay">
          <h1 className="hero2-title" data-aos="fade-left">Find Your Hotel</h1>

          <div className="search-box">
            <div className="input-group">
              <label data-aos="fade-right">Check-in</label>
              <input data-aos="fade-left" type="date" />
            </div>

            <div className="input-group">
              <label data-aos="fade-left" >Check-out</label>
              <input data-aos="fade-right" type="date" />
            </div>
          </div>
        </div>
      </section>

</div>



    <div className="hotel-page">
      {/* Hotel 1 */}
      <section className="hotel-card" data-aos="fade-up">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          alt="Relais Spa Val d'Europe"
          className="hotel-img"
        />
        <div className="hotel-info">
          <h2 data-aos="fade-left" >Relais Spa Val d'Europe</h2>
          <p className="desc" data-aos="fade-left">
            Located in Chessy, just 30 km from Villepinte, this elegant hotel offers
            luxury rooms, a relaxing spa, and a modern restaurant. Perfect for
            travelers looking for comfort and convenience.
          </p>
          <p className="details" data-aos="fade-left">📍 2.8 km from city center | ⭐ 8.7 (Fabulous)</p>
           {/* <Link to="/Form">
          <button className="price-btn" data-aos="fade-left">Bock Now</button>
          </Link>   */}

          <Link
  to="/Form"
  state={{
    hotelId: 1,
    hotelName: "Relais Spa Val d'Europe"
  }}
>
  <button className="price-btn">Book Now</button>
</Link>


        </div>
      </section>

      {/* Hotel 2 */}
      <section className="hotel-card" data-aos="fade-up">
        <img
          src="https://plus.unsplash.com/premium_photo-1661881436846-5a0f53025711?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBsb2JieXxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
          alt="Zenitude Hôtel Résidences Chessy"
          className="hotel-img"
        />
        <div className="hotel-info">
          <h2 data-aos="fade-right">Zenitude Hôtel Résidences Chessy</h2>
          <p className="desc" data-aos="fade-right">
            A peaceful property with an indoor pool, spa, and panoramic views.
            Ideal for families and couples seeking relaxation just a few minutes
            from Disneyland Paris.
          </p>
          <p className="details" data-aos="fade-right">📍 3.1 km from center | ⭐ 8.2 (Very Good)</p>
         {/* <Link to="/Form">
          <button className="price-btn" data-aos="fade-left">Bock Now</button>
          </Link> */}

<Link
  to="/Form"
  state={{
    hotelId: 2,
    hotelName: "Zenitude Hôtel Résidences Chessy"
  }}
>
  <button className="price-btn" data-aos="fade-left">Book Now</button>
</Link>


        </div>
      </section>

      {/* Hotel 3 */}
      <section className="hotel-card" data-aos="fade-up">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Family 3P Chessy Disney"
          className="hotel-img"
        />
        <div className="hotel-info">
          <h2 data-aos="fade-left">Family 3P Chessy Disney</h2>
          <p className="desc" data-aos="fade-left">
            Comfortable family rooms with all amenities, located close to
            Disneyland and shopping centers. Perfect for family holidays and
            long stays.
          </p>
          <p className="details" data-aos="fade-left">📍 2.6 km from center | ⭐ 9.9 (Exceptional)</p>
          {/* <Link to="/Form">
          <button className="price-btn" data-aos="fade-left">Bock Now</button>
          </Link> */}

<Link
  to="/Form"
  state={{
    hotelId: 3,
    hotelName: "Family 3P Chessy Disney"
  }}
>
  <button className="price-btn" data-aos="fade-left">Book Now</button>
</Link>


        </div>
        <div >
 
</div>
      </section>
     <div className="dd">
  <Link to="/subhotel">
    <button className="see-more1-btn">See More</button>
  </Link>
</div>
    
    </div>
    
    </>
   
  );
};

export default HotelPage;
