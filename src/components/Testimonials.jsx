import React from "react";

const Testimonials = () => {

  const testimonials = [
    {
      brand: "Parker",
      company: "& Co.",
      text: "Also the customer service is phenomenal. I would purchase again.",
    },
    {
      brand: "HAYDEN",
      company: "PULP & BEAUTY",
      text: "Great product line. Very attentive staff to deal with.",
    },
    {
      brand: "GOOD",
      company: "MOOD",
      text: "Are you looking to your beauty at an affordable price? Look no further.",
    },
  ];

  return (
    <section className="testimonial-section">

      <div className="testimonial-container">

        <h2 className="testimonial-heading">
          As seen in
        </h2>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (

            <div
              className="testimonial-card"
              key={index}
            >

              <div className="brand-name">

                <strong>
                  {item.brand}
                </strong>

                <span>
                  {item.company}
                </span>

              </div>

              <p>
                "{item.text}"
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;