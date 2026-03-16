import React from "react";
import { Link } from "react-router-dom";
function Subhotel() {
  return (
    <>
      <div className="sub-total">

        {/* ===== HERO SECTION ===== */}
        <section className="hero3-section">
          <div className="overlay3">
            <h1 className="hero3-title" data-aos="fade-left">Discover stays that feel like home,anywhere you go</h1>

            <div className="search3-box">
              <div className="input3-group">
                <label data-aos="fade-right">Check-in</label>
                <input data-aos="fade-left" type="date" />
              </div>

              <div className="input3-group">
                <label data-aos="fade-left">Check-out</label>
                <input data-aos="fade-right" type="date" />
              </div>
            </div>
          </div>
        </section>

      </div>

      <div className="hotel3-page">

        {/* Hotel 1 */}
        <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="Relais Spa Val d'Europe"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-left">Relais Spa Val d'Europe</h2>
            <p className="desc3" data-aos="fade-left">
              Located in Chessy, just 30 km from Villepinte…
            </p>
            <p className="details3" data-aos="fade-left">
              📍 2.8 km from city center | ⭐ 8.7 (Fabulous)
            </p>

            {/* <Link to="/Form">
             <button className="price3-btn" data-aos="fade-right">Bock Now</button>
             </Link> */}
             <Link
                to="/Form"
                state={{
                  hotelId: 1,
                  hotelName: "Zenitude Hôtel Résidences Chessy"
                }}
              >
                <button className="price-btn" data-aos="fade-left">Book Now</button>
              </Link>

          </div>
        </section>

        {/* Hotel 2 */}
        <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://plus.unsplash.com/premium_photo-1661881436846-5a0f53025711"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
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

          <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://img.freepik.com/free-photo/interior-modern-comfortable-hotel-room_1232-1822.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel1 Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
             <Link
               to="/Form"
               state={{
                 hotelId: 4,
                 hotelName: "Zenitude Hôtel1 Résidences Chessy"
               }}
             >
               <button className="price-btn" data-aos="fade-left">Book Now</button>
             </Link>
          </div>
        </section>

          <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel2 Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
           <Link
             to="/Form"
             state={{
               hotelId: 5,
               hotelName: "Zenitude Hôtel2 Résidences Chessy"
             }}
           >
             <button className="price-btn" data-aos="fade-left">Book Now</button>
           </Link>
          </div>
        </section>

          <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtSD5rykvF0Wea4NiSQIHlIBKjE3OebDZYXdn4TTtmTVSVP_pMbz3frDiDOghIlTM12O8&usqp=CAU"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel3 Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
             <Link
               to="/Form"
               state={{
                 hotelId: 6,
                 hotelName: "Zenitude Hôtel3 Résidences Chessy"
               }}
             >
               <button className="price-btn" data-aos="fade-left">Book Now</button>
             </Link>
          </div>
        </section>

          <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://thumbs.dreamstime.com/b/desert-oasis-spa-resort-pool-sunbeds-palm-trees-near-sand-dunes-luxury-wellness-hotel-sunset-vacation-peaceful-serene-367432535.jpg"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel4 Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
           <Link
             to="/Form"
             state={{
               hotelId: 7,
               hotelName: "Zenitude Hôtel4 Résidences Chessy"
             }}
           >
             <button className="price-btn" data-aos="fade-left">Book Now</button>
           </Link>
          </div>
        </section>


          <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://www.voxelmatters.com/wp-content/uploads/2023/03/EL-COSMICO_3D-printed_Hotel_Interior_MarfaTX_concept-render-scaled.jpg"
            alt="Zenitude Hôtel Résidences Chessy"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-right">Zenitude Hôtel5 Résidences Chessy</h2>
            <p className="desc3" data-aos="fade-right">
              A peaceful property with an indoor pool…
            </p>
            <p className="details3" data-aos="fade-right">
              📍 3.1 km from center | ⭐ 8.2 (Very Good)
            </p>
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
        <section className="hotel3-card" data-aos="fade-up">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Family 3P Chessy Disney"
            className="hotel-img"
          />
          <div className="hotel3-info">
            <h2 data-aos="fade-left">Family 3P Chessy Disney</h2>
            <p className="desc3" data-aos="fade-left">
              Comfortable family rooms…
            </p>
            <p className="details3" data-aos="fade-left">
              📍 2.6 km from center | ⭐ 9.9 (Exceptional)
            </p>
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
        </section>

      </div>
    </>
  );
}

export default Subhotel;