import React, { useEffect, useState } from "react";
import serviceImg from "../../../public/img/img8.jpg";
import { apiUrl, fileUrl } from "../BackendForm/http";
import { Link } from "react-router-dom";

export default function LastestService() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get service image URL
  const getServiceImage = (image) => {
    if (!image) return serviceImg;

    return `${fileUrl.replace(/\/+$/, "")}/uploads/services/small/${image}`;
  };

  // Fetch latest services
  useEffect(() => {
    const fetchLatestServices = async () => {
      try {
        const res = await fetch(`${apiUrl}get-lastes-service?limit=4`, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const result = await res.json();

        console.table(
          (result.data || []).map((service) => ({
            id: service.id,
            title: service.title,
            image: service.image,
            imageUrl: getServiceImage(service.image),
          })),
        );

        setServices(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        console.error("Failed to fetch services:", err);
        setError(err.message || "Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchLatestServices();
  }, []);

  return (
    <div className="section-3 bg-light py-5">
      <div className="container py-5">
        <div className="section-header text-center">
          <span>Our services</span>
          <h2>Our construction services</h2>
          <p>
            We offer a diverse array of construction services, spanning
            residential, commercial, and industrial projects.
          </p>
        </div>

        <div className="row pt-4">
          {loading && <p className="text-center">Loading services...</p>}

          {!loading && error && (
            <p className="text-danger text-center">
              Cannot load services: {error}
            </p>
          )}

          {!loading && !error && services.length === 0 && (
            <p className="text-center">No services available.</p>
          )}

          {!loading &&
            !error &&
            services.map((service) => (
              <div className="col-md-3 col-lg-3 mb-4" key={service.id}>
                <div className="item h-100">
                  <div className="service-image">
                    <img
                      src={getServiceImage(service.image)}
                      onError={(e) => {
                        console.error(
                          "Image failed to load:",
                          e.currentTarget.src,
                        );

                        e.currentTarget.onerror = null;
                        e.currentTarget.src = serviceImg;
                      }}
                      alt={service.title || "Service"}
                      className="w-100"
                    />
                  </div>

                  <div className="service-body">
                    <div className="service-title">
                      <h3>{service.title}</h3>
                    </div>

                    <div className="service-content">
                      <p>{service.short_desc}</p>
                    </div>

                    <Link
                      to={`/service/${service.id}`}
                      className="btn btn-primary small"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
