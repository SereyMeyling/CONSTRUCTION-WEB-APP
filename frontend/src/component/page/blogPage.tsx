import React, { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";

import BlockImg from "../../../public/img/img7.jpg";
import { apiUrl, fileUrl } from "../BackendForm/http";
import { Link } from "react-router-dom";

export default function BlogPage() {
  const [articles, setarticles] = useState([]);
  const fetchLastestArticles = async () => {
    const res = await fetch(apiUrl + "get-latest-articles", {
      method: "GET",
    });
    const result = await res.json();
    if (result.status == true) {
      setarticles(result.data);
    }
  };
  useEffect(() => {
    fetchLastestArticles();
  }, []);
  return (
    <>
      <Header></Header>
      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="Our Blogs"
          text="  We excel at transforming visions into reality through outstanding
                      craftsmanship and precise.attention to detail. with years
                      of experience and a dedication to quanlity."
        ></Hero>
        <section className="section-6 bg-light py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Blog & News</span>
              <h2>Articles & Blog Posts</h2>
              <p>
                We offer a diverse array of construction services,spanning
                residential,commercial, and industrial projects.
              </p>
            </div>

            <div className="row pt-3">
              {articles &&
                articles.map((article) => {
                  return (
                    <div className="col-md-4 py-4">
                      <div className="card shadow border-0">
                        <div className="card-img-top">
                          <img
                            src={`${fileUrl}uploads/articles/small/${article.image}`}
                            alt=""
                            className="w-100"
                          />
                        </div>
                        <div className="card-body p-4">
                          <div className="mb-3">
                            <Link to={`/blog/${article.id}`} className="title">
                              {article.title}
                            </Link>
                          </div>
                          <Link
                            to={`/blog/${article.id}`}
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
      </main>
      <Footer></Footer>
    </>
  );
}
