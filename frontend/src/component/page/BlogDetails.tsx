import React, { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";
import { Link, useParams } from "react-router-dom";
import { apiUrl, fileUrl } from "../BackendForm/http";
import LastestTestimonial from "../LastestTestimonial/lastestTestimonial";
export default function BlogDetails() {
  const { id } = useParams();

  const [blog, setblog] = useState([null]);
  const [lastestblog, setLastestblog] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLastestblog = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${apiUrl}get-latest-articles`);

      if (!res.ok) {
        throw new Error("Failed to fetch blog");
      }

      const result = await res.json();
      if (result.status) {
        setLastestblog(result.data);
      } else {
        setLastestblog(null);
      }
    } catch (error) {
      console.error("Fetch blog Error:", error);
      setLastestblog(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchblog = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${apiUrl}get-article/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch blog");
      }

      const result = await res.json();
      if (result.status) {
        setblog(result.data);
      } else {
        setblog(null);
      }
    } catch (error) {
      console.error("Fetch blog Error:", error);
      setblog(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchblog();
    fetchLastestblog();
  }, [id]);

  if (loading) {
    return <div className="container py-5">Loading...</div>;
  }

  if (!blog) {
    return <div className="container py-5">blog not found!</div>;
  }
  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading={"Blog & News"}
          text=""
        />
        <section className="section-11">
          <div className="container py-5">
            <div className="row">
              <div className="col-md-8">
                <h2>{blog.title}</h2>
                <div className="pb-3">
                  <strong>{blog.author}</strong> on {blog.created_at}
                </div>
                <div>
                  <img
                    className="w-100"
                    src={`${fileUrl}uploads/articles/large/${blog.image}`}
                    alt={blog.title || "blog"}
                  />
                </div>
                <div
                  dangerouslySetInnerHTML={{
                    __html: blog.content || "",
                  }}
                />
              </div>

              <div className="col-md-4">
                <div className="card shadow border-0 sidebar">
                  <div className="card-body px-5 py-4">
                    <h3 className="mt-2 mb-3">Lastest Blogs</h3>
                    {lastestblog &&
                      lastestblog.map((blog) => {
                        return (
                          <div className="d-flex border-bottom mb-3 pt-2">
                            <div className="pe-3 pb-2">
                              <Link to={`/blog/${blog.id}`}>
                                <img
                                  className="w-50"
                                  src={`${fileUrl}uploads/articles/small/${blog.image}`}
                                />
                              </Link>
                            </div>

                            <Link to={`/blog/${blog.id}`} className="title">
                              {blog.title}
                            </Link>
                            <hr />
                          </div>
                        );
                      })}
                  </div>
                </div>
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
