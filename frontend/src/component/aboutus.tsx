import React from "react";
import aboutImg from "../../public/img/img6.jpg";
export default function AboutUs() {
  return (
    <section className="section-2 py-5">
      <div className="container py-5">
        <div className="row">
          <div className="col-md-6">
            <img src={aboutImg} className="w-100" />
          </div>
          <div className="col-md-6">
            <span>about us</span>
            <h2>Crafting structures that last a lifetime.</h2>
            <p>
              Building enduring structure requires a comprehensive approach that
              combines advanced materials , resilient design,routine
              maintenance,and combines advanced materials,resilient
              design,routine maintance,and sustainable pratices.By drawing on
              historical insights and utilizing modern technology.
            </p>
            <p>
              Designing structure that stand the test of time involves a
              seamless bled of cutting-edge materials,durable design,ongoing
              upkeep,and eco-friendly pratices.By combining lessons from the
              apst with the power of modern technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
