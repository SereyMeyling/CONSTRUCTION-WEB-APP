import React, { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";
import { Link, useParams } from "react-router-dom";
import { apiUrl, fileUrl } from "../BackendForm/http";
import LastestTestimonial from "../LastestTestimonial/lastestTestimonial";

export default function ServiceDetail() {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = async () => {
    try {
      const res = await fetch(`${apiUrl}get-services`);

      if (!res.ok) {
        throw new Error("Failed to fetch services");
      }

      const result = await res.json();

      console.log("All Services:", result);

      setServices(result.data || []);
    } catch (error) {
      console.error("Fetch Services Error:", error);
    }
  };

  const fetchService = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${apiUrl}get-service/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch service");
      }

      const result = await res.json();

      console.log("Single Service:", result);

      if (result.status) {
        setService(result.data);
      } else {
        setService(null);
      }
    } catch (error) {
      console.error("Fetch Service Error:", error);
      setService(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchService();
    fetchServices();
  }, [id]);

  if (loading) {
    return <div className="container py-5">Loading...</div>;
  }

  if (!service) {
    return <div className="container py-5">Service not found!</div>;
  }

  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading={service.title || ""}
          text=""
        />

        <section className="section-10">
          <div className="container py-5">
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0 sidebar">
                  <div className="card-body px-4 py-4">
                    <h3 className="mt-2 mb-3">Our Services</h3>


                    <ul>
                      {services.map((item) => (
                        <li key={item.id}>
                          <Link to={`/service/${item.id}`}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-9">
                <div>
                  <img
                    className="w-100"
                    src={`${fileUrl}uploads/services/large/${service.image}`}
                    alt={service.title || "Service"}
                  />
                </div>

                <h3 className="py-3">{service.title}</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html: service.content || "",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="section-11 bg-light py-5">
          <LastestTestimonial />
        </section>
      </main>

      <Footer />
    </>
  );
}
