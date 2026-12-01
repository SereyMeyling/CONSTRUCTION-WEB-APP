import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Header from "./../header";
import Footer from "./../footer";

import aboutImg from "../../public/img/img6.jpg";


import AboutUs from "./../aboutus";

{
  /* npm i swiper */
}
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import { apiUrl, token } from "../BackendForm/http";
import LastestService from "../LastestService/lastestService";
import Lastestprojects from "../LastestProjects/lastestprojects";
import Lastestarticle from "../LastestArticle/lastestarticle";
import LastestTestimonial from "../LastestTestimonial/lastestTestimonial";

export default function Home() {
  const [services, setServices] = useState([]);
  const fetchLastesservices = async () => {
    const res = await fetch(apiUrl + "get-lastes-service?limit=4", {
      method: "GET",
    });
    const result = await res.json();
    setServices(result.data);
  };
  useEffect(() => {
    fetchLastesservices();
  }, []);

  return (
    <div>
      <Header></Header>
      <main>
        {/* ahero section */}
        <section className="section-1">
          <div className="hero d-flex align-items-center">
            <div className="container-fluid">
              <div className="text-center">
                <span>Welcome Amazing Constructions</span>
                <h1>
                  Crafting dreams with <br />
                  Precision and excellence{" "}
                </h1>
                <p>
                  We excel at transforming visions into reality through
                  outstanding craftsmanship and precise. <br /> attention to
                  detail. with years of experience and a dedication to quanlity.
                </p>
                <div className="mt-4">
                  <a className="btn btn-primary large">Contact Now</a>
                  <a className="btn btn-secondary ms-2 large">View Projects</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* about us */}
        <AboutUs></AboutUs>
        {/* our service */}
        <LastestService></LastestService>
        {/* why choose us */}
        <section className="section-4 py-5">
          <div className="container py-5">
            <div className="section-header text-center">
              <span>Why Choose Us</span>
              <h2>Discover our wide variety of projects.</h2>
              <p>
                Created in close partnership with our clients and
                collaborators,this approch merges industry expertise, <br />
                decades of experience,innovation, and flexibility to
                consistently deliver excellence
              </p>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">💡</div>
                  <div className="card-title m-3">
                    <h3>Cutting-Edge Solutions</h3>
                  </div>

                  <p>
                    Small actions create big impacts.It all begins and ends with
                    each emmployee commiting to safer work practices
                    daily,ensuring they return home safely.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">🪙</div>
                  <div className="card-title m-3">
                    <h3>Cutting-Edge Solutions</h3>
                  </div>

                  <p>
                    Small actions create big impacts.It all begins and ends with
                    each emmployee commiting to safer work practices
                    daily,ensuring they return home safely.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">💹</div>
                  <div className="card-title m-3">
                    <h3>Cutting-Edge Solutions</h3>
                  </div>

                  <p>
                    Small actions create big impacts.It all begins and ends with
                    each emmployee commiting to safer work practices
                    daily,ensuring they return home safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* our projects */}
        <Lastestprojects></Lastestprojects>

        {/* testimonials */}
        <LastestTestimonial></LastestTestimonial>

        {/* blog and news */}
        <Lastestarticle></Lastestarticle>
      </main>
      <Footer></Footer>
    </div>
  );
}
