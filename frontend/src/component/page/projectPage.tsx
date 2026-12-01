import React, { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";
import { Link } from "react-router-dom";
import { apiUrl, fileUrl } from "../BackendForm/http";

export default function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLatestProjects = async () => {
    try {
      const res = await fetch(`${apiUrl}get-projects`, {
        method: "GET",
      });

      const result = await res.json();

      console.log("Projects API:", result);

      if (result.status === true) {
        setProjects(result.data || []);

        // Check each project's image filename
        result.data.forEach((project) => {
          console.log(
            `Project ID: ${project.id}`,
            `Title: ${project.title}`,
            `Image: ${project.image}`,
          );
        });
      }
    } catch (error) {
      console.error("Fetch Projects Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatestProjects();
  }, []);

  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="Our Projects"
          text="We excel at transforming visions into reality through outstanding craftsmanship and precise attention to detail. With years of experience and a dedication to quality."
        />

        <div className="section-3 bg-light py-5">
          <div className="container py-5">
            <div className="section-header text-center">
              <span>Our Projects</span>

              <h2>Discover our diverse range of projects</h2>

              <p>
                We offer a diverse array of construction services, spanning
                residential, commercial, and industrial projects.
              </p>
            </div>

            <div className="row pt-4">
              {loading ? (
                <div className="col-12 text-center">Loading projects...</div>
              ) : projects.length > 0 ? (
                projects.map((project) => {
                  const imageUrl = `${fileUrl}uploads/projects/small/${project.image}`;

                  return (
                    <div className="col-md-6 col-lg-3 mb-4" key={project.id}>
                      <div className="item h-100">
                        <div className="service-image">
                          <img
                            src={imageUrl}
                            alt={project.title}
                            className="w-100"
                            style={{
                              height: "220px",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              console.error("Image failed:", imageUrl);

                              e.target.src = "/placeholder.png";
                            }}
                          />
                        </div>

                        <div className="service-body">
                          <div className="service-title">
                            <h3>{project.title}</h3>
                          </div>

                          <div className="service-content">
                            <p>{project.short_desc}</p>
                          </div>

                          <Link
                            to={`/project/${project.id}`}
                            className="btn btn-primary small"
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-12 text-center">No projects found.</div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
