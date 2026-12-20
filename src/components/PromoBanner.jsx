import React from 'react'
import banner1 from './../assets/banner1.png'
import banner2 from './../assets/banner2.png'

const PromoBanner = () => {
    return (
        <section className="promo-section">
            {/* left banner */}

            <div className="promo-card">
                <img
                    src={banner1}
                    alt="Intensive Glow C+ Serum"
                />

                <div className="promo-content">
                    <p className="promo-label">
                        NEW COLLECTION
                    </p>

                    <h2>
                        Intensive Glow C+
                        <br />
                        Serum
                    </h2>
                    <button>EXPLORE MORE</button>
                </div>
            </div>


            {/*    RIGHT BANNER */}
            <div className="promo-card">
                <img
                    src={banner2}
                    alt="25% off Everything"
                />

                <div className="promo-content">
                    <h2>25% off Everything</h2>

                    <p  className="promo-description">
                        Makeup with extended range in
                        <br />
                        colors for every human.
                    </p>

                    <button> SHOP NOW </button>
                </div>
            </div>
        </section>
    );
};

export default PromoBanner