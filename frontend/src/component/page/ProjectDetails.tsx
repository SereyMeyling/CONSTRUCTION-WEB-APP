import React, { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";
import { Link, useParams } from "react-router-dom";
import { apiUrl, fileUrl } from "../BackendForm/http";
import LastestTestimonial from "../LastestTestimonial/lastestTestimonial";

export default function ProjectDetails() {
  const { id } = useParams();

  const [project, setproject] = useState([null]);
  const [loading, setLoading] = useState(true);

  const fetchProject = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${apiUrl}get-project/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch project");
      }

      const result = await res.json();
      if (result.status) {
        setproject(result.data);
      } else {
        setproject(null);
      }
    } catch (error) {
      console.error("Fetch project Error:", error);
      setproject(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, []);

  if (loading) {
    return <div className="container py-5">Loading...</div>;
  }

  if (!project) {
    return <div className="container py-5">project not found!</div>;
  }
  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading={project.title || ""}
          text=""
        />

        <section className="section-10">
          <div className="container py-5">
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0 sidebar">
                  <div className="card-body px-4 py-4">
                    <h3 className="mt-2 mb-3">Insights</h3>

                    <ul>
                      {project.location && (
                        <li className="mb-2">
                          <span className="text-body-secondary">Location</span>
                          <p>{project.location}</p>
                        </li>
                      )}
                      {project.construction_type && (
                        <li className="mb-2">
                          <span className="text-body-secondary">
                            Construction Type
                          </span>
                          <p>{project.construction_type}</p>
                        </li>
                      )}
                      {project.sector && (
                        <li className="mb-2">
                          <span className="text-body-secondary">Sector</span>
                          <p>{project.sector}</p>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-9">
                <div>
                  <img
                    className="w-100"
                    src={`${fileUrl}uploads/projects/large/${project.image}`}
                    alt={project.title || "project"}
                  />
                </div>

                <h3 className="py-3">{project.title}</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html: project.content || "",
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
