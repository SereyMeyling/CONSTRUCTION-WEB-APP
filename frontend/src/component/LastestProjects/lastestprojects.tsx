import React, { useEffect, useState } from "react";
import constructionImg from "../../../public/img/img5.jpg";
import { apiUrl, fileUrl } from "../BackendForm/http";
import { Link } from "react-router-dom";
export default function Lastestprojects() {
  const [projects, setProjects] = useState([]);
  const fetchLastestProjects = async () => {
    const res = await fetch(apiUrl + "get-latest-projects?limit=4", {
      method: "GET",
    });
    const result = await res.json();
    if (result.status == true) {
      setProjects(result.data);
    }
  };
  useEffect(() => {
    fetchLastestProjects();
  }, []);
  return (
    <section className="section-3 bg-light py-5">
      <div className="container">
        <div className="section-header text-center">
          <span>Our projects</span>
          <h2>Discover our diverse range of projects</h2>
          <p>
            We offer a diverse array of construction services,spanning
            residential,commercial,and industrial projects.
          </p>
        </div>
        <div className="row">
          {projects &&
            projects.map((project) => {
              return (
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        //   src={constructionImg}
                        src={`${fileUrl}uploads/projects/small/${project.image}`}
                        alt=""
                        className="w-100"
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
            })}
        </div>
      </div>
    </section>
  );
}
