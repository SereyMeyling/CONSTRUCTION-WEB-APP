import React, { useState, useRef, useMemo } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

export default function CreateTestimonial({ placeholder }) {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "Content",
    }),
    [placeholder],
  );
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const naviagate = useNavigate();

  const onSubmit = async (data) => {
    setIsDisable(true);

    try {
      const newData = {
        ...data,
        imageId: imageId,
      };

      console.log("Submitting testimonial:", newData);

      const res = await fetch(apiUrl + "testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify(newData),
      });

      const result = await res.json();

      console.log("Create testimonial response:", result);

      if (res.ok && result.status === true) {
        toast.success(
          result.message || result.errors || "Testimonial added successfully!",
        );

        setTimeout(() => {
          naviagate("/admin/testimonials");
        }, 1000);
      } else {
        if (result.errors) {
          Object.values(result.errors)
            .flat()
            .forEach((message) => {
              toast.error(String(message));
            });
        } else {
          toast.error(result.message || "Failed to create testimonial.");
        }
      }
    } catch (error) {
      console.error("Create testimonial error:", error);
      toast.error("Cannot create testimonial. Please try again.");
    } finally {
      setIsDisable(false);
    }
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setIsDisable(true);

    try {
      const res = await fetch(apiUrl + "temp-images", {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: formData,
      });

      const result = await res.json();

      console.log("Upload response:", result);

      if (!res.ok || result.status !== true) {
        toast.error(
          result.errors?.image?.[0] || result.message || "Image upload failed",
        );
        return;
      }

      const uploadedImageId = result.imageId ?? result.data?.id;

      if (!uploadedImageId) {
        console.error("Image ID is missing:", result);
        toast.error("Upload succeeded, but image ID is missing.");
        return;
      }

      setImageId(uploadedImageId);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Cannot upload image. Please try again.");
    } finally {
      setIsDisable(false);
    }
  };

  return (
    <>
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
                    <h4 className="h5">Testimonials/Create</h4>
                    <Link to="/admin/testimonials" className="btn btn-primary">
                      Back
                    </Link>
                  </div>
                  <hr />
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Testimonial
                      </label>

                      <textarea
                        placeholder="Testimonial"
                        className={`form-control ${errors.testimonial ? "is-invalid" : ""}`}
                        rows={4}
                        {...register("testimonial", {
                          required: "The Testimonial field is required",
                        })}
                      />

                      {errors.testimonial && (
                        <p className="invalid-feedback">
                          {errors.testimonial.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Citation
                      </label>
                      <input
                        type="text"
                        className={`form-control ${errors.citation && "is-invalid"}`}
                        placeholder="Citation"
                        {...register("citation", {
                          required: "The Citation field is required",
                        })}
                      />
                      {errors.citation && (
                        <p className="invalid-feedback">
                          {errors.citation?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Desgination
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Designation"
                        {...register("designation")}
                      />
                      {errors.desgination && (
                        <p className="invalid-feedback">
                          {errors.desgination?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Image
                      </label>
                      <br />
                      <input type="file" onChange={handleFile} />
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="" className="form-label">
                            Status
                          </label>
                          <select
                            id=""
                            className="form-control"
                            {...register("status")}
                          >
                            <option value="1">Active</option>
                            <option value="0">Block</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button disabled={isDisable} className="btn btn-primary">
                      Submit
                    </button>
                  </form>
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
