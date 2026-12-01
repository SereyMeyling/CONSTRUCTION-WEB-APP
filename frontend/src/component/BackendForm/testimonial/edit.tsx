import React, { useState, useRef, useMemo, useEffect } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import JoditEditor from "jodit-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token, fileUrl } from "../http";

export default function EditTestimonial({ placeholder }) {
  const editor = useRef(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [testimonial, settestimonial] = useState(null);
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Load existing testimonial
  useEffect(() => {
    const fetchtestimonial = async () => {
      try {
        setIsLoading(true);

        const res = await fetch(`${apiUrl}testimonials/${id}`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });

        const result = await res.json();

        if (!res.ok || result.status !== true || !result.data) {
          throw new Error(result.message || "Failed to load testimonial");
        }

        const data = result.data;

        settestimonial(data);
        setContent(data.content || "");

        reset({
          testimonial: data.testimonial || "",
          citation: data.citation || "",
          designation: data.designation || "",
          status: String(data.status ?? 1),
        });
      } catch (error) {
        console.error("Fetch testimonial error:", error);
        toast.error(error.message || "Cannot load testimonial");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchtestimonial();
    } else {
      setIsLoading(false);
      toast.error("testimonial ID is missing");
    }
  }, [id, reset]);

  // Update testimonial
  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}testimonials/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({
          ...data,
          content,
          imageId,
        }),
      });

      const result = await res.json();

      if (!res.ok || result.status !== true) {
        const message = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Failed to update testimonial";

        toast.error(message);
        return;
      }

      toast.success(result.message || "testimonial updated successfully");
      navigate("/admin/testimonials");
    } catch (error) {
      console.error("Update testimonial error:", error);
      toast.error("An error occurred while updating the testimonial");
    }
  };

  // Upload replacement image
  const handleFile = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setIsDisable(true);

    try {
      const res = await fetch(`${apiUrl}temp-images`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || result.status !== true) {
        const message = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Image upload failed";

        toast.error(message);
        return;
      }

      setImageId(result.data.id);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Upload image error:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsDisable(false);
    }
  };
  return (
    <>
      <Header />

      <main>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              <SidebarBackend />
            </div>

            <div className="col-md-9">
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Testimonials / Edit</h4>

                    <Link to="/admin/testimonials" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  {isLoading ? (
                    <p>Loading testimonial...</p>
                  ) : !testimonial ? (
                    <div className="alert alert-danger">
                      testimonial could not be loaded. Check the API response.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Testimonial
                        </label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.testimonial ? "is-invalid" : ""
                          }`}
                          {...register("testimonial", {
                            required: "The testimonial field is required",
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
                          className={`form-control ${
                            errors.citation ? "is-invalid" : ""
                          }`}
                          {...register("citation", {
                            required: "The citation field is required",
                          })}
                        />

                        {errors.citation && (
                          <p className="invalid-feedback">
                            {errors.citation.message}
                          </p>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Designation</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.designation ? "is-invalid" : ""
                          }`}
                          {...register("designation", {
                            required: "The designation field is required",
                          })}
                        />

                        {errors.designation && (
                          <p className="invalid-feedback">
                            {errors.designation.message}
                          </p>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">
                          Replace Image (optional)
                        </label>

                        <input
                          type="file"
                          className="form-control"
                          accept="image/*"
                          onChange={handleFile}
                          disabled={isDisable}
                        />
                      </div>

                      <div className="mb-3">
                        {testimonial.image && (
                          <>
                            <p>Current image:</p>

                            <img
                              src={`${fileUrl}uploads/testimonial/${testimonial.image}`}
                              alt={testimonial.title || "testimonial image"}
                              style={{
                                maxWidth: "200px",
                                height: "auto",
                                objectFit: "cover",
                              }}
                            />
                          </>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Status</label>

                        <select
                          className="form-control"
                          {...register("status")}
                        >
                          <option value="1">Active</option>
                          <option value="0">Block</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={isDisable || isSubmitting}
                        className="btn btn-primary"
                      >
                        {isDisable
                          ? "Uploading image..."
                          : isSubmitting
                            ? "Updating..."
                            : "Update"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
