import React, { useState, useRef, useMemo, useEffect } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import JoditEditor from "jodit-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token, fileUrl } from "../http";

export default function EditService({ placeholder }) {
  const editor = useRef(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [service, setService] = useState(null);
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

  // Load existing service
  useEffect(() => {
    const fetchService = async () => {
      try {
        setIsLoading(true);

        const res = await fetch(`${apiUrl}services/${id}`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });

        const result = await res.json();

        if (!res.ok || result.status !== true || !result.data) {
          throw new Error(result.message || "Failed to load service");
        }

        const data = result.data;

        setService(data);
        setContent(data.content || "");

        reset({
          title: data.title || "",
          slug: data.slug || "",
          short_desc: data.short_desc || "",
          status: String(data.status ?? 1),
        });
      } catch (error) {
        console.error("Fetch service error:", error);
        toast.error(error.message || "Cannot load service");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchService();
    } else {
      setIsLoading(false);
      toast.error("Service ID is missing");
    }
  }, [id, reset]);

  // Update service
  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}services/${id}`, {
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
          : result.message || "Failed to update service";

        toast.error(message);
        return;
      }

      toast.success(result.message || "Service updated successfully");
      navigate("/admin/services");
    } catch (error) {
      console.error("Update service error:", error);
      toast.error("An error occurred while updating the service");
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
                    <h4 className="h5">Services / Edit</h4>

                    <Link to="/admin/services" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  {isLoading ? (
                    <p>Loading service...</p>
                  ) : !service ? (
                    <div className="alert alert-danger">
                      Service could not be loaded. Check the API response.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="mb-3">
                        <label className="form-label">Name</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.title ? "is-invalid" : ""
                          }`}
                          {...register("title", {
                            required: "The title field is required",
                          })}
                        />

                        {errors.title && (
                          <p className="invalid-feedback">
                            {errors.title.message}
                          </p>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Slug</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.slug ? "is-invalid" : ""
                          }`}
                          {...register("slug", {
                            required: "The slug field is required",
                          })}
                        />

                        {errors.slug && (
                          <p className="invalid-feedback">
                            {errors.slug.message}
                          </p>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Short Description</label>

                        <textarea
                          className="form-control"
                          rows={4}
                          {...register("short_desc")}
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Content</label>

                        <JoditEditor
                          ref={editor}
                          value={content}
                          config={config}
                          tabIndex={1}
                          onBlur={(value) => setContent(value)}
                        />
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
                        {service.image && (
                          <>
                            <p>Current image:</p>

                            <img
                              src={`${fileUrl}uploads/services/small/${service.image}`}
                              alt={service.title || "Service image"}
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
