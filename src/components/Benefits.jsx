import React from "react";
import {
  FaCube,
  FaLeaf,
  FaComments,
  FaCreditCard,
} from "react-icons/fa";

const Benefits = () => {
  const benefits = [
    {
      icon: <FaCube />,
      title: "Free Shipping",
      text: "Free Shipping for orders over $130",
    },
    {
      icon: <FaLeaf />,
      title: "Returns",
      text: "Within 30 days for an exchange.",
    },
    {
      icon: <FaComments />,
      title: "Online Support",
      text: "24 hours a day, 7 days a week",
    },
    {
      icon: <FaCreditCard />,
      title: "Flexible Payment",
      text: "Pay with Multiple Credit Cards",
    },
  ];

  return (
    <section className="benefits-section">

      <div className="benefits-container">

        {benefits.map((benefit, index) => (
          <div
            className="benefit-card"
            key={index}
          >

            <div className="benefit-icon">
              {benefit.icon}
            </div>

            <h3>
              {benefit.title}
            </h3>

            <p>
              {benefit.text}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Benefits;