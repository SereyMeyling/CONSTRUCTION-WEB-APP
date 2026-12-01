import React, { useEffect, useState } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { apiUrl, token } from "../http";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function ShowTestimonial() {
  const [testimonials, settestimonials] = useState([]);
  const fetchtestimonials = async () => {
    const res = await fetch(apiUrl + "testimonials", {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
    });
    const result = await res.json();

    if (result.status === true) {
      settestimonials(result.data);
    }
  };

  const deletetestimonials = async (id) => {
    if (confirm("Are you sure you want to delete?")) {
      const res = await fetch(apiUrl + "testimonials/" + id, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();

      if (result.status == true) {
        const newtestimonials = testimonials.filter(
          (testimonials) => testimonials.id != id,
        );
        settestimonials(newtestimonials);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    }
  };

  useEffect(() => {
    fetchtestimonials();
  }, []);
  return (
    <>
      {" "}
      <Header></Header>
      <main className="">
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              {/* sidebar */}
              <SidebarBackend></SidebarBackend>
            </div>
            <div className="col-md-9">
              {/* dashboard */}
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Testimonials</h4>
                    <Link
                      to="/admin/testimonials/create"
                      className="btn btn-primary"
                    >
                      Create
                    </Link>
                  </div>
                  <hr />
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Testimonials</th>
                        <th>Citation</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testimonials &&
                        testimonials.map((testimonial) => {
                          return (
                            <tr key={`testimonials-${testimonial.id}`}>
                              <td style={{ width: "40px" }}>
                                {testimonial.id}
                              </td>
                              <td style={{ width: "140px" }}>
                                {testimonial.testimonial}
                              </td>
                              <td style={{ width: "60px" }}>
                                {testimonial.citation}
                              </td>
                              <td style={{ width: "60px" }}>
                                {testimonial.status == 1 ? "Active" : "Block"}
                              </td>
                              <td style={{ width: "100px" }}>
                                <Link
                                  to={`/admin/testimonials/edit/${testimonial.id}`}
                                  className="btn btn-info btn-sm"
                                >
                                  Edit
                                </Link>

                                <Link
                                  onClick={() =>
                                    deletetestimonials(testimonial.id)
                                  }
                                  to=""
                                  className="btn btn-danger btn-sm"
                                >
                                  Delete
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </>
  );
}
