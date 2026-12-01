import React, { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import testtiImg from "../../../public/img/img5.jpg";
import { apiUrl, fileUrl } from "../BackendForm/http";

export default function LastestTestimonial() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get testimonial image URL
  const getTestimonialImage = (image) => {
    if (!image) return testtiImg;

    return `${fileUrl.replace(/\/+$/, "")}/uploads/testimonial/${image}`;
  };

  // Fetch testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch(`${apiUrl}get-testimonials`, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`API request failed: ${res.status}`);
        }

        const result = await res.json();

        console.log("Testimonials API response:", result);

        if (result.status === true && Array.isArray(result.data)) {
          console.table(
            result.data.map((testimonial) => ({
              id: testimonial.id,
              citation: testimonial.citation,
              designation: testimonial.designation,
              image: testimonial.image,
              status: testimonial.status,
            })),
          );

          setTestimonials(result.data);
        } else {
          setTestimonials([]);
          setError(result.message || "No testimonials found.");
        }
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
        setError(err.message || "Unable to load testimonials.");
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <section className="section-5 py-5">
      <div className="container">
        <div className="section-header text-center">
          <span>Testimonials</span>
          <h2>What people are saying about us</h2>
          <p>
            We offer a diverse array of construction services, spanning
            residential, commercial, and industrial projects.
          </p>
        </div>

        {loading && <p className="text-center">Loading testimonials...</p>}

        {!loading && error && (
          <p className="text-danger text-center">{error}</p>
        )}

        {!loading && !error && testimonials.length === 0 && (
          <p className="text-center">No testimonials available.</p>
        )}

        {!loading && !error && testimonials.length > 0 && (
          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={3}
            pagination={{ clickable: true }}
            breakpoints={{
              320: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="card shadow border-0 h-100">
                  <div className="card-body p-5">
                    <div className="rating">⭐⭐⭐⭐⭐</div>

                    <div className="content pt-4 pb-2">
                      {testimonial.testimonial}
                    </div>

                    <hr />

                    <div className="d-flex align-items-center meta">
                      <div
                        style={{
                          width: "70px",
                          height: "70px",
                          flexShrink: 0,
                          overflow: "hidden",
                          borderRadius: "50%",
                        }}
                      >
                        <img
                          src={getTestimonialImage(testimonial.image)}
                          onError={(e) => {
                            console.error(
                              "Testimonial image failed:",
                              e.currentTarget.src,
                            );

                            e.currentTarget.onerror = null;
                            e.currentTarget.src = testtiImg;
                          }}
                          alt={testimonial.citation || "Testimonial"}
                          className="w-100 h-100"
                          style={{ objectFit: "cover" }}
                        />
                      </div>

                      <div className="ps-3">
                        <div className="name">{testimonial.citation}</div>

                        <div>{testimonial.designation}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
