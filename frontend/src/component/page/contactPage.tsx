import React from "react";
import Header from "../header";
import Footer from "../footer";
import Hero from "../hero";
import { useForm } from "react-hook-form";
import { apiUrl } from "../BackendForm/http";
import { toast } from "react-toastify";
export default function ContactPage() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const res = await fetch(apiUrl + "contact-now", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (result.status == true) {
      toast.success(result.message);
      reset();
    } else {
      toast.error(result.message);
    }
  };
  return (
    <>
      <Header></Header>
      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="Contact Us"
          text="  We excel at transforming visions into reality through outstanding
                      craftsmanship and precise.attention to detail. with years
                      of experience and a dedication to quanlity."
        ></Hero>
        <section className="section-9 py-5">
          <div className="container">
            {" "}
            <div className="section-header text-center">
              <span></span>
              <h2>Contact Us</h2>
              <p>
                our dedicated experts are here to help you with any of your
                questions,contact us by <br /> filling out the form below and we
                will be in touch shortly.
              </p>
            </div>
            <div className="row mt-5">
              <div className="col-md-3">
                <div className="card shadow border-0 mb-3">
                  <div className="card-body p-4">
                    <h3>Call Us</h3>
                    <div>
                      <a href="#">(855-000-0000)</a>
                    </div>
                    <h3>You can write us</h3>
                    <div>
                      <a href="#">myg_construction@gmail.com</a>
                    </div>
                    <h3>Address</h3>
                    <p>B-15x</p>
                  </div>
                </div>
              </div>
              <div className="col-md-9">
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="row">
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Name
                          </label>
                          <input
                            type="text"
                            {...register("name", {
                              required: "The name field is required",
                            })}
                            className={`form-control form-control-lg ${errors.name && "is-invalid"}`}
                            placeholder="Enter Name"
                          />
                          {errors.name && (
                            <p className="invalid-feedback">
                              {errors.name?.message}
                            </p>
                          )}
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Email
                          </label>
                          <input
                            type="text"
                            {...register("email", {
                              required: "The email field is required",
                              pattern: {
                                value:
                                  /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address",
                              },
                            })}
                            className={`form-control form-control-lg ${errors.email && "is-invalid"}`}
                            placeholder="Enter Email"
                          />
                          {errors.email && (
                            <p className="invalid-feedback">
                              {errors.email?.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Phone
                          </label>
                          <input
                            type="phone"
                            {...register("phone", {
                              required: "The phone field is required",
                            })}
                            className="form-control form-control-lg"
                            placeholder="Enter Phone"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Subject
                          </label>
                          <input
                            type="text"
                            {...register("subject", {
                              required: "The subject field is required",
                            })}
                            className="form-control form-control-lg"
                            placeholder="Enter Subject"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="" className="form-label">
                          Messsage
                        </label>
                        <textarea
                          name=""
                          id=""
                          className="form-control form-control-lg"
                          rows={10}
                          placeholder="Message"
                        ></textarea>
                      </div>
                      <button className="btn btn-primary large mt-3">
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer></Footer>
    </>
  );
}
